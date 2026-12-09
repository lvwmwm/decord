// Module ID: 6902
// Function ID: 6903
// Name: WebAuthnErrorUtils
// Dependencies: [5850, 2]
// Exports: isUnknownPasskeyError

// Module 6902 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5850 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
