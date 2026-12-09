// Module ID: 16542
// Function ID: 16543
// Name: openCustomizeBadgesSheet
// Dependencies: [5634, 16543, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16542 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16543, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
