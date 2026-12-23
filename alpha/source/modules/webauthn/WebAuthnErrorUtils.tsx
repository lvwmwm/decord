// Module ID: 6089
// Function ID: 6090
// Name: WebAuthnErrorUtils
// Dependencies: [6078, 2]
// Exports: isUnknownPasskeyError

// Module 6089 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 6078 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
