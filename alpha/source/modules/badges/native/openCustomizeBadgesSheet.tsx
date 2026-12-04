// Module ID: 16439
// Function ID: 16440
// Name: openCustomizeBadgesSheet
// Dependencies: [5645, 16440, 2124, 2]
// Exports: openCustomizeBadgesSheet

// Module 16439 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16440, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
