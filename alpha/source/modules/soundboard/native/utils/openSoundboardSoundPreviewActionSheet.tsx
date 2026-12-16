// Module ID: 18971
// Function ID: 18972
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5740, 18972, 2126, 2]
// Exports: default

// Module 18971 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18972, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
