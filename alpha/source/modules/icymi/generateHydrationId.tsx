// Module ID: 8953
// Function ID: 8954
// Name: generateHydrationId
// Dependencies: [2]
// Exports: generateHydrationId

// Module 8953 (generateHydrationId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/generateHydrationId.tsx");

export function generateHydrationId(startingIndex, endingIndex) {
  return "hydration-" + startingIndex + "-" + endingIndex;
}
