// Module ID: 17074
// Function ID: 17075
// Name: openCustomizeBadgesSheet
// Dependencies: [5832, 17075, 2128, 2]
// Exports: openCustomizeBadgesSheet

// Module 17074 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17075, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
