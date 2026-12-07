// Module ID: 16561
// Function ID: 16562
// Name: openCustomizeBadgesSheet
// Dependencies: [5617, 16562, 2124, 2]
// Exports: openCustomizeBadgesSheet

// Module 16561 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16562, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
