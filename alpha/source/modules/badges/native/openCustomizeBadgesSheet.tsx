// Module ID: 16371
// Function ID: 16372
// Name: openCustomizeBadgesSheet
// Dependencies: [5581, 16372, 2123, 2]
// Exports: openCustomizeBadgesSheet

// Module 16371 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16372, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
