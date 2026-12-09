// Module ID: 11861
// Function ID: 11862
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5634, 11862, 2125, 2]
// Exports: default

// Module 11861 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11862, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
