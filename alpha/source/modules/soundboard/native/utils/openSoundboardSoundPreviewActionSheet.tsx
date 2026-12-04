// Module ID: 18874
// Function ID: 18875
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5645, 18875, 2124, 2]
// Exports: default

// Module 18874 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18875, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
