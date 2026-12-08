// Module ID: 16574
// Function ID: 16575
// Name: openCustomizeBadgesSheet
// Dependencies: [5620, 16575, 2124, 2]
// Exports: openCustomizeBadgesSheet

// Module 16574 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16575, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
