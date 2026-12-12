// Module ID: 11930
// Function ID: 11931
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5671, 11931, 2125, 2]
// Exports: default

// Module 11930 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11931, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
