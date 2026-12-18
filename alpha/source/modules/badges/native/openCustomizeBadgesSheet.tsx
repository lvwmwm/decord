// Module ID: 16895
// Function ID: 16896
// Name: openCustomizeBadgesSheet
// Dependencies: [5764, 16896, 2127, 2]
// Exports: openCustomizeBadgesSheet

// Module 16895 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16896, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
