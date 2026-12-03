// Module ID: 18806
// Function ID: 18807
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5581, 18807, 2123, 2]
// Exports: default

// Module 18806 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18807, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
