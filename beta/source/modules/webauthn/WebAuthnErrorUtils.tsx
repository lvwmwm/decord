// Module ID: 6845
// Function ID: 6846
// Name: WebAuthnErrorUtils
// Dependencies: [5793, 2]
// Exports: isUnknownPasskeyError

// Module 6845 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5793 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
