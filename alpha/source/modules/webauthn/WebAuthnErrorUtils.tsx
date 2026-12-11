// Module ID: 5926
// Function ID: 5927
// Name: WebAuthnErrorUtils
// Dependencies: [5915, 2]
// Exports: isUnknownPasskeyError

// Module 5926 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5915 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
