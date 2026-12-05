// Module ID: 16511
// Function ID: 16512
// Name: openCustomizeBadgesSheet
// Dependencies: [5616, 16512, 2124, 2]
// Exports: openCustomizeBadgesSheet

// Module 16511 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16512, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
