// Module ID: 18646
// Function ID: 18647
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5616, 18647, 2124, 2]
// Exports: default

// Module 18646 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18647, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
