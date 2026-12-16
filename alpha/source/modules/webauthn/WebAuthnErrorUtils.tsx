// Module ID: 5995
// Function ID: 5996
// Name: WebAuthnErrorUtils
// Dependencies: [5984, 2]
// Exports: isUnknownPasskeyError

// Module 5995 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5984 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
