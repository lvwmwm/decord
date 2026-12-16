// Module ID: 11820
// Function ID: 11821
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5619, 11821, 2124, 2]
// Exports: default

// Module 11820 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11821, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
