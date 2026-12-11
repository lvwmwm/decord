// Module ID: 18792
// Function ID: 18793
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5668, 18793, 2125, 2]
// Exports: default

// Module 18792 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18793, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
