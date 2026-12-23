// Module ID: 12362
// Function ID: 12363
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5832, 12363, 2128, 2]
// Exports: default

// Module 12362 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12363, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
