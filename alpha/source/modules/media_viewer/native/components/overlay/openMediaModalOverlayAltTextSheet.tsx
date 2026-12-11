// Module ID: 11904
// Function ID: 11905
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5668, 11905, 2125, 2]
// Exports: default

// Module 11904 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11905, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
