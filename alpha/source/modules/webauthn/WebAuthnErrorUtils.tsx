// Module ID: 5923
// Function ID: 5924
// Name: WebAuthnErrorUtils
// Dependencies: [5912, 2]
// Exports: isUnknownPasskeyError

// Module 5923 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5912 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
