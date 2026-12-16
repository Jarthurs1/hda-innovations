export function rewriteMessage(raw, { fromAddress, forwardTo }) {
  const split = splitHeaders(raw);
  if (!split) return null;

  const headers = parseHeaders(split.headerText);
  if (shouldSkip(headers, forwardTo)) return null;

  const originalFrom = headerValue(headers, "from");
  const replyTo = headerValue(headers, "reply-to") || originalFrom;
  const kept = headers.filter((header) => keepHeader(header.name));
  const next = [
    `From: ${fromAddress}`,
    `To: ${forwardTo}`,
    `Reply-To: ${replyTo}`,
    `X-HDA-Original-From: ${originalFrom}`,
    "X-HDA-Forwarded: 1",
    `Message-ID: <${Date.now()}@hdainnovations.com>`,
    ...kept.map((header) => `${header.name}: ${header.value}`),
  ];

  return Buffer.concat([Buffer.from(`${next.join("\r\n")}\r\n\r\n`, "utf8"), split.body]);
}

function shouldSkip(headers, forwardTo) {
  if (headerValue(headers, "x-hda-forwarded")) return true;
  const auto = headerValue(headers, "auto-submitted").toLowerCase();
  if (auto && auto !== "no") return true;
  return addressOf(headerValue(headers, "from")) === forwardTo.toLowerCase();
}

function keepHeader(name) {
  const lower = name.toLowerCase();
  if (lower.startsWith("content-")) return true;
  return ["subject", "date", "mime-version"].includes(lower);
}

function splitHeaders(raw) {
  const crlf = raw.indexOf("\r\n\r\n");
  if (crlf !== -1) {
    return { headerText: raw.subarray(0, crlf).toString("utf8"), body: raw.subarray(crlf + 4) };
  }
  const lf = raw.indexOf("\n\n");
  if (lf === -1) return null;
  return { headerText: raw.subarray(0, lf).toString("utf8"), body: raw.subarray(lf + 2) };
}

function parseHeaders(text) {
  const lines = text.replace(/\r?\n[ \t]+/g, " ").split(/\r?\n/);
  return lines.flatMap((line) => {
    const index = line.indexOf(":");
    if (index === -1) return [];
    return [{ name: line.slice(0, index).trim(), value: line.slice(index + 1).trim() }];
  });
}

function headerValue(headers, name) {
  return headers.find((header) => header.name.toLowerCase() === name)?.value ?? "";
}

function addressOf(value) {
  const match = value.match(/<([^>]+)>/);
  return (match ? match[1] : value).trim().toLowerCase();
}
