// Module ID: 18870
// Function ID: 18871
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5671, 18871, 2125, 2]
// Exports: default

// Module 18870 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18871, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
