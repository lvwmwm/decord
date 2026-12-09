// Module ID: 5889
// Function ID: 5890
// Name: WebAuthnErrorUtils
// Dependencies: [5878, 2]
// Exports: isUnknownPasskeyError

// Module 5889 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
