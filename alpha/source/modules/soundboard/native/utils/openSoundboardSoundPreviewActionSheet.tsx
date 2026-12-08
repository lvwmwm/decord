// Module ID: 18704
// Function ID: 18705
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5620, 18705, 2124, 2]
// Exports: default

// Module 18704 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18705, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
