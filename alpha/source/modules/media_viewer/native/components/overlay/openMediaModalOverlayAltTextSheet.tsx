// Module ID: 12021
// Function ID: 12022
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5755, 12022, 2127, 2]
// Exports: default

// Module 12021 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12022, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
