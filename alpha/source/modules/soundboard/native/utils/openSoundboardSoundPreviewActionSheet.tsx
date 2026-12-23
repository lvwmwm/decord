// Module ID: 19277
// Function ID: 19278
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5834, 19278, 2128, 2]
// Exports: default

// Module 19277 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19278, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
