// Module ID: 15128
// Function ID: 15129
// Name: inviteLookupCooldown
// Dependencies: [2]
// Exports: deferAutomaticInviteLookupsFor, getInviteLookupRetryAt

// Module 15128 (inviteLookupCooldown)
import size from "module_2" /* 2 */;

let closure_0 = 0;
const result = size.fileFinishedImporting("modules/instant_invite/inviteLookupCooldown.tsx");

export function getInviteLookupRetryAt() {
  return closure_0;
}
export function deferAutomaticInviteLookupsFor(rateLimitFloorMs) {
  closure_0 = Math.max(closure_0, Date.now() + rateLimitFloorMs);
}
