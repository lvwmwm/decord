// Module ID: 6087
// Function ID: 6088
// Name: WebAuthnErrorUtils
// Dependencies: [6076, 2]
// Exports: isUnknownPasskeyError

// Module 6087 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 6076 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
