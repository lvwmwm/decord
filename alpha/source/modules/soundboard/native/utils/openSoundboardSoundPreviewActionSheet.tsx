// Module ID: 19416
// Function ID: 19417
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5835, 19417, 2128, 2]
// Exports: default

// Module 19416 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19417, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
