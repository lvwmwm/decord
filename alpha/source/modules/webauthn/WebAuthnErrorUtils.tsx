// Module ID: 6010
// Function ID: 6011
// Name: WebAuthnErrorUtils
// Dependencies: [5999, 2]
// Exports: isUnknownPasskeyError

// Module 6010 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5999 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
