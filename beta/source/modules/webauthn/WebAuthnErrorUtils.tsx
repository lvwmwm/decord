// Module ID: 5872
// Function ID: 5873
// Name: WebAuthnErrorUtils
// Dependencies: [5861, 2]
// Exports: isUnknownPasskeyError

// Module 5872 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5861 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
