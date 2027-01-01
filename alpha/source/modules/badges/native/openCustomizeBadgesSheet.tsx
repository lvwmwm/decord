// Module ID: 17241
// Function ID: 17242
// Name: openCustomizeBadgesSheet
// Dependencies: [5835, 17242, 2128, 2]
// Exports: openCustomizeBadgesSheet

// Module 17241 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17242, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
