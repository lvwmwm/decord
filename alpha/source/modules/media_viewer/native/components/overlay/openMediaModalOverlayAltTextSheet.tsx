// Module ID: 12051
// Function ID: 12052
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5764, 12052, 2127, 2]
// Exports: default

// Module 12051 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12052, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
