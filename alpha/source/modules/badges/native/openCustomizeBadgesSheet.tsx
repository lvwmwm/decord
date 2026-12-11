// Module ID: 16588
// Function ID: 16589
// Name: openCustomizeBadgesSheet
// Dependencies: [5668, 16589, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16588 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16589, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
