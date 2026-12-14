// Module ID: 12263
// Function ID: 12264
// Name: hasPartySize
// Dependencies: [2]
// Exports: hasPartySize

// Module 12263 (hasPartySize)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/hasPartySize.tsx");

export function hasPartySize(partySize) {
  return partySize.partySize > -1 && partySize.maxPartySize > -1;
}
