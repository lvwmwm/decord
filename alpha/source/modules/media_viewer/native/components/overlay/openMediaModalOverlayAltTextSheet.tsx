// Module ID: 12010
// Function ID: 12011
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5740, 12011, 2126, 2]
// Exports: default

// Module 12010 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12011, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
