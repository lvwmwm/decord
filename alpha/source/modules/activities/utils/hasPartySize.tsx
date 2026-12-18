// Module ID: 12435
// Function ID: 12436
// Name: hasPartySize
// Dependencies: [2]
// Exports: hasPartySize

// Module 12435 (hasPartySize)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/hasPartySize.tsx");

export function hasPartySize(partySize) {
  return partySize.partySize > -1 && partySize.maxPartySize > -1;
}
