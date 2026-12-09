// Module ID: 16167
// Function ID: 16168
// Name: openCustomizeBadgesSheet
// Dependencies: [5315, 16168, 2121, 2]
// Exports: openCustomizeBadgesSheet

// Module 16167 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16168, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
