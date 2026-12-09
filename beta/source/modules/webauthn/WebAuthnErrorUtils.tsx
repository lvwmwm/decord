// Module ID: 5874
// Function ID: 5875
// Name: WebAuthnErrorUtils
// Dependencies: [5863, 2]
// Exports: isUnknownPasskeyError

// Module 5874 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5863 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
