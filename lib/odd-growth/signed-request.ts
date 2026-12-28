import { createHmac, timingSafeEqual } from "node:crypto";

type SignedPayload = {
  user_id?: string;
  algorithm?: string;
};

function decodeBase64Url(input: string): Buffer {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64");
}

export function parseSignedRequest(
  signedRequest: string,
  appSecret: string,
): SignedPayload | null {
  const [encodedSignature, payload] = signedRequest.split(".", 2);
  if (!encodedSignature || !payload) return null;

  const signature = decodeBase64Url(encodedSignature);
  const expected = createHmac("sha256", appSecret).update(payload).digest();
  if (signature.length !== expected.length || !timingSafeEqual(signature, expected)) {
    return null;
  }

  try {
    const data = JSON.parse(decodeBase64Url(payload).toString("utf8")) as SignedPayload;
    if (data.algorithm && data.algorithm.toUpperCase() !== "HMAC-SHA256") {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}
