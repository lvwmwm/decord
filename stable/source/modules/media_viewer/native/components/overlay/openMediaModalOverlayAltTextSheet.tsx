// Module ID: 11932
// Function ID: 11933
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5671, 11933, 2125, 2]
// Exports: default

// Module 11932 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11933, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
