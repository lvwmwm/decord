// Module ID: 6090
// Function ID: 6091
// Name: WebAuthnErrorUtils
// Dependencies: [6079, 2]
// Exports: isUnknownPasskeyError

// Module 6090 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 6079 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
