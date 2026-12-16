// Module ID: 16734
// Function ID: 16735
// Name: openCustomizeBadgesSheet
// Dependencies: [5740, 16735, 2126, 2]
// Exports: openCustomizeBadgesSheet

// Module 16734 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16735, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
