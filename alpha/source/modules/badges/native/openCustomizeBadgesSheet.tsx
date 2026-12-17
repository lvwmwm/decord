// Module ID: 16773
// Function ID: 16774
// Name: openCustomizeBadgesSheet
// Dependencies: [5755, 16774, 2127, 2]
// Exports: openCustomizeBadgesSheet

// Module 16773 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16774, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
