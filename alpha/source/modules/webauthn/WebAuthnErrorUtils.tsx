// Module ID: 5875
// Function ID: 5876
// Name: WebAuthnErrorUtils
// Dependencies: [5864, 2]
// Exports: isUnknownPasskeyError

// Module 5875 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5864 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
