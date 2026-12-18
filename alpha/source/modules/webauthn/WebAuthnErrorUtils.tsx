// Module ID: 6019
// Function ID: 6020
// Name: WebAuthnErrorUtils
// Dependencies: [6008, 2]
// Exports: isUnknownPasskeyError

// Module 6019 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 6008 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
