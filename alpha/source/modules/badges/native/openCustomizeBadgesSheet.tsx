// Module ID: 17088
// Function ID: 17089
// Name: openCustomizeBadgesSheet
// Dependencies: [5834, 17089, 2128, 2]
// Exports: openCustomizeBadgesSheet

// Module 17088 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17089, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
