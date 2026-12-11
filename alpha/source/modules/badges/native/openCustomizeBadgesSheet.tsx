// Module ID: 16610
// Function ID: 16611
// Name: openCustomizeBadgesSheet
// Dependencies: [5671, 16611, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16610 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16611, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
