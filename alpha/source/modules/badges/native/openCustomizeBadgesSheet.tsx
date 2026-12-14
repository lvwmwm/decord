// Module ID: 16643
// Function ID: 16644
// Name: openCustomizeBadgesSheet
// Dependencies: [5671, 16644, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16643 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16644, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
