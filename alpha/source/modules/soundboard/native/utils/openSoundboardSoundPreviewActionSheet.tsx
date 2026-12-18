// Module ID: 19092
// Function ID: 19093
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5764, 19093, 2127, 2]
// Exports: default

// Module 19092 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19093, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
