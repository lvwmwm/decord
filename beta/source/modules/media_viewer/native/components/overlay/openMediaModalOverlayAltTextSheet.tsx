// Module ID: 12072
// Function ID: 12073
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5315, 12073, 2121, 2]
// Exports: default

// Module 12072 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12073, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
