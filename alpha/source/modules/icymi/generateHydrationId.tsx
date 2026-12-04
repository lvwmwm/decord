// Module ID: 8955
// Function ID: 8956
// Name: generateHydrationId
// Dependencies: [2]
// Exports: generateHydrationId

// Module 8955 (generateHydrationId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/generateHydrationId.tsx");

export function generateHydrationId(startingIndex, endingIndex) {
  return "hydration-" + startingIndex + "-" + endingIndex;
}
