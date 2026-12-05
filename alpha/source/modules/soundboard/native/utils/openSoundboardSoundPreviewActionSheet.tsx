// Module ID: 18877
// Function ID: 18878
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5645, 18878, 2124, 2]
// Exports: default

// Module 18877 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18878, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
