// Module ID: 17145
// Function ID: 17146
// Name: openCustomizeBadgesSheet
// Dependencies: [5835, 17146, 2128, 2]
// Exports: openCustomizeBadgesSheet

// Module 17145 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17146, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
