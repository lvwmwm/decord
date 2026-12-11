// Module ID: 8989
// Function ID: 8990
// Name: generateHydrationId
// Dependencies: [2]
// Exports: generateHydrationId

// Module 8989 (generateHydrationId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/generateHydrationId.tsx");

export function generateHydrationId(startingIndex, endingIndex) {
  return "hydration-" + startingIndex + "-" + endingIndex;
}
