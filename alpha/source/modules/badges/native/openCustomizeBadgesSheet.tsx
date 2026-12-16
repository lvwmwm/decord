// Module ID: 16737
// Function ID: 16738
// Name: openCustomizeBadgesSheet
// Dependencies: [5740, 16738, 2126, 2]
// Exports: openCustomizeBadgesSheet

// Module 16737 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16738, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
