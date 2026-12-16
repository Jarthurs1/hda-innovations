import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { SendEmailCommand, SESClient } from "@aws-sdk/client-ses";
import { createHash } from "node:crypto";
import { validateInquiry } from "./validate.mjs";

const s3 = new S3Client({});
const ses = new SESClient({});
const fromAddress = required("FROM_ADDRESS");
const toAddress = required("TO_ADDRESS");
const bucketName = required("BUCKET");
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

export async function handler(event) {
  const origin = header(event, "origin");
  const headers = responseHeaders(origin);

  if (event.requestContext?.http?.method === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  const bodyText = decodeBody(event);
  if (bodyText.length > 8000) {
    return json(413, { accepted: false, error: "The message is too large." }, headers);
  }

  let payload;
  try {
    payload = JSON.parse(bodyText);
  } catch {
    return json(400, { accepted: false, error: "The inquiry could not be read." }, headers);
  }

  const result = validateInquiry(payload);
  if (!result.ok) {
    const status = result.honeypot ? 400 : 422;
    return json(status, { accepted: false, error: result.errors[0] }, headers);
  }

  const marker = claimKey(result.value);
  if (!(await claim(marker))) {
    return json(409, { accepted: false, error: "This inquiry was already received." }, headers);
  }

  try {
    await ses.send(
      new SendEmailCommand({
        Source: fromAddress,
        Destination: { ToAddresses: [toAddress] },
        ReplyToAddresses: [result.value.email],
        Message: {
          Subject: {
            Data: `Inquiry: ${result.value.interest} - ${result.value.name}`,
            Charset: "UTF-8",
          },
          Body: { Text: { Data: messageText(result.value), Charset: "UTF-8" } },
        },
      }),
    );
  } catch (error) {
    await release(marker);
    throw error;
  }

  return json(202, { accepted: true }, headers);
}

function messageText(value) {
  return [
    `Name: ${value.name}`,
    `Email: ${value.email}`,
    `Company: ${value.company || "(not provided)"}`,
    `Area of interest: ${value.interest}`,
    "",
    value.message,
  ].join("\n");
}

function claimKey(value) {
  const hash = createHash("sha256")
    .update(`${value.email}\n${value.message}`)
    .digest("hex");
  return `dedup/${hash}`;
}

async function claim(key) {
  try {
    await s3.send(
      new PutObjectCommand({
        Bucket: bucketName,
        Key: key,
        Body: new Date().toISOString(),
        IfNoneMatch: "*",
      }),
    );
    return true;
  } catch (error) {
    if (error?.$metadata?.httpStatusCode === 412 || error?.name === "PreconditionFailed") {
      return false;
    }
    throw error;
  }
}

async function release(key) {
  await s3.send(new DeleteObjectCommand({ Bucket: bucketName, Key: key }));
}

function decodeBody(event) {
  const raw = event.body ?? "";
  if (!event.isBase64Encoded) return raw;
  return Buffer.from(raw, "base64").toString("utf8");
}

function responseHeaders(origin) {
  const headers = { "content-type": "application/json" };
  if (origin && allowedOrigins.has(origin)) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-headers"] = "content-type";
    headers["access-control-allow-methods"] = "POST, OPTIONS";
    headers.vary = "Origin";
  }
  return headers;
}

function json(statusCode, body, headers) {
  return { statusCode, headers, body: JSON.stringify(body) };
}

function header(event, name) {
  const headers = event.headers ?? {};
  const found = Object.keys(headers).find((key) => key.toLowerCase() === name);
  return found ? headers[found] : "";
}

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}
