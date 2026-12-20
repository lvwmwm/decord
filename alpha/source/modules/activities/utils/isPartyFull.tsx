// Module ID: 12562
// Function ID: 12563
// Name: isPartyFull
// Dependencies: [2]
// Exports: isPartyFull

// Module 12562 (isPartyFull)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isPartyFull.tsx");

export function isPartyFull(partySize) {
  let maxPartySize;
  ({ partySize, maxPartySize } = partySize);
  return partySize > -1 && maxPartySize > 0 && partySize >= maxPartySize;
}
