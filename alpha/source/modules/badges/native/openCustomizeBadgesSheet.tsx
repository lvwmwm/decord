// Module ID: 17097
// Function ID: 17098
// Name: openCustomizeBadgesSheet
// Dependencies: [5834, 17098, 2128, 2]
// Exports: openCustomizeBadgesSheet

// Module 17097 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17098, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
