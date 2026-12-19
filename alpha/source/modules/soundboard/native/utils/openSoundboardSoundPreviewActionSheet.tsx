// Module ID: 19149
// Function ID: 19150
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5736, 19150, 2127, 2]
// Exports: default

// Module 19149 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19150, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
