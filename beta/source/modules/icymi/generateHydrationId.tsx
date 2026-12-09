// Module ID: 8931
// Function ID: 8932
// Name: generateHydrationId
// Dependencies: [2]
// Exports: generateHydrationId

// Module 8931 (generateHydrationId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/generateHydrationId.tsx");

export function generateHydrationId(startingIndex, endingIndex) {
  return "hydration-" + startingIndex + "-" + endingIndex;
}
