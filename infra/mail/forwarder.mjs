import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { SendRawEmailCommand, SESClient } from "@aws-sdk/client-ses";
import { createHash } from "node:crypto";
import { rewriteMessage } from "./rewrite.mjs";

const s3 = new S3Client({});
const ses = new SESClient({});
const forwardTo = required("FORWARD_TO");
const fromAddress = required("FROM_ADDRESS");
const bucketName = required("BUCKET");

export async function handler(event) {
  for (const record of event.Records ?? []) {
    const key = decodeURIComponent(record.s3.object.key.replace(/\+/g, " "));
    if (!key.startsWith("inbound/")) continue;
    await forwardObject(key);
  }
}

async function forwardObject(key) {
  const object = await s3.send(new GetObjectCommand({ Bucket: bucketName, Key: key }));
  const raw = Buffer.from(await object.Body.transformToByteArray());
  if (raw.length > 9_000_000) {
    console.log(JSON.stringify({ skipped: "too-large", key, bytes: raw.length }));
    return;
  }

  const rewritten = rewriteMessage(raw, { fromAddress, forwardTo });
  if (!rewritten) {
    console.log(JSON.stringify({ skipped: "not-forwarded", key }));
    return;
  }

  const marker = `forwarded/${createHash("sha256").update(key).digest("hex")}`;
  if (!(await claim(marker))) {
    console.log(JSON.stringify({ skipped: "duplicate", key }));
    return;
  }

  await ses.send(
    new SendRawEmailCommand({
      Source: fromAddress,
      Destinations: [forwardTo],
      RawMessage: { Data: rewritten },
    }),
  );
  console.log(JSON.stringify({ forwarded: true, key }));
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

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}
