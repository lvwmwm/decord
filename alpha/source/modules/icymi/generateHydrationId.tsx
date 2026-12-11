// Module ID: 9000
// Function ID: 9001
// Name: generateHydrationId
// Dependencies: [2]
// Exports: generateHydrationId

// Module 9000 (generateHydrationId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/generateHydrationId.tsx");

export function generateHydrationId(startingIndex, endingIndex) {
  return "hydration-" + startingIndex + "-" + endingIndex;
}
