// Module ID: 19328
// Function ID: 19329
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5835, 19329, 2128, 2]
// Exports: default

// Module 19328 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19329, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
