// Module ID: 18691
// Function ID: 18692
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5617, 18692, 2124, 2]
// Exports: default

// Module 18691 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18692, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
