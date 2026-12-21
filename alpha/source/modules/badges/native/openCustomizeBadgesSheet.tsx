// Module ID: 16959
// Function ID: 16960
// Name: openCustomizeBadgesSheet
// Dependencies: [5736, 16960, 2127, 2]
// Exports: openCustomizeBadgesSheet

// Module 16959 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16960, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
