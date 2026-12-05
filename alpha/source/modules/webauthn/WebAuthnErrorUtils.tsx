// Module ID: 5871
// Function ID: 5872
// Name: WebAuthnErrorUtils
// Dependencies: [5860, 2]
// Exports: isUnknownPasskeyError

// Module 5871 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5860 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
