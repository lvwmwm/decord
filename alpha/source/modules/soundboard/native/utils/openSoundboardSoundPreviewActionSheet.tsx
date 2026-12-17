// Module ID: 19014
// Function ID: 19015
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5755, 19015, 2127, 2]
// Exports: default

// Module 19014 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19015, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
