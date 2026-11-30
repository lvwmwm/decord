// Module ID: 18256
// Function ID: 18257
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5258, 18257, 2121, 2]
// Exports: default

// Module 18256 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18257, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
