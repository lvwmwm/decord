// Module ID: 18858
// Function ID: 18859
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5671, 18859, 2125, 2]
// Exports: default

// Module 18858 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18859, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
