// Module ID: 16560
// Function ID: 16561
// Name: openCustomizeBadgesSheet
// Dependencies: [5617, 16561, 2124, 2]
// Exports: openCustomizeBadgesSheet

// Module 16560 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16561, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
