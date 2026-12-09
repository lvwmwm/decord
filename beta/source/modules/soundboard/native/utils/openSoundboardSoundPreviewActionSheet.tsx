// Module ID: 18694
// Function ID: 18695
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5619, 18695, 2124, 2]
// Exports: default

// Module 18694 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18695, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
