// Module ID: 5836
// Function ID: 5837
// Name: WebAuthnErrorUtils
// Dependencies: [5825, 2]
// Exports: isUnknownPasskeyError

// Module 5836 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5825 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
