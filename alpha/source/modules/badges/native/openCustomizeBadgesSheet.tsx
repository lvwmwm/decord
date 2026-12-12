// Module ID: 16639
// Function ID: 16640
// Name: openCustomizeBadgesSheet
// Dependencies: [5671, 16640, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16639 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16640, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
