// Module ID: 12073
// Function ID: 12074
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5315, 12074, 2121, 2]
// Exports: default

// Module 12073 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12074, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
