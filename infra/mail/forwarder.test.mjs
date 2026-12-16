import assert from "node:assert/strict";
import test from "node:test";
import { rewriteMessage } from "./rewrite.mjs";

const options = {
  fromAddress: "john@hdainnovations.com",
  forwardTo: "jarthurs1@gmail.com",
};

test("rewrites the sender and keeps the message body", () => {
  const raw = Buffer.from(
    [
      "From: Visitor <visitor@example.com>",
      "To: john@hdainnovations.com",
      "Subject: Project",
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "Hello from the visitor.",
    ].join("\r\n"),
    "utf8",
  );

  const rewritten = rewriteMessage(raw, options).toString("utf8");
  assert.match(rewritten, /From: john@hdainnovations.com/);
  assert.match(rewritten, /Reply-To: Visitor <visitor@example.com>/);
  assert.match(rewritten, /X-HDA-Forwarded: 1/);
  assert.match(rewritten, /Hello from the visitor\./);
  assert.doesNotMatch(rewritten, /^From: Visitor/m);
});

test("does not forward a message that was already forwarded", () => {
  const raw = Buffer.from(
    "From: john@hdainnovations.com\r\nX-HDA-Forwarded: 1\r\nSubject: Loop\r\n\r\nAgain",
    "utf8",
  );
  assert.equal(rewriteMessage(raw, options), null);
});

test("does not forward mail that already came from the Gmail destination", () => {
  const raw = Buffer.from(
    "From: jarthurs1@gmail.com\r\nSubject: Loop\r\n\r\nAgain",
    "utf8",
  );
  assert.equal(rewriteMessage(raw, options), null);
});
