// Module ID: 12205
// Function ID: 12206
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5736, 12206, 2127, 2]
// Exports: default

// Module 12205 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12206, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
