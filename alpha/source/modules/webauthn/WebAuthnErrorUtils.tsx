// Module ID: 5900
// Function ID: 5901
// Name: WebAuthnErrorUtils
// Dependencies: [5889, 2]
// Exports: isUnknownPasskeyError

// Module 5900 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5889 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
