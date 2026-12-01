// Module ID: 16110
// Function ID: 16111
// Name: openCustomizeBadgesSheet
// Dependencies: [5258, 16111, 2121, 2]
// Exports: openCustomizeBadgesSheet

// Module 16110 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16111, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
