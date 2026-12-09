// Module ID: 16562
// Function ID: 16563
// Name: openCustomizeBadgesSheet
// Dependencies: [5619, 16563, 2124, 2]
// Exports: openCustomizeBadgesSheet

// Module 16562 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16563, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
