// Module ID: 17227
// Function ID: 17228
// Name: openCustomizeBadgesSheet
// Dependencies: [5835, 17228, 2128, 2]
// Exports: openCustomizeBadgesSheet

// Module 17227 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17228, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
