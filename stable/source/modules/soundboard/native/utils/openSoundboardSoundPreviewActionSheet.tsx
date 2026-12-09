// Module ID: 18313
// Function ID: 18314
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5315, 18314, 2121, 2]
// Exports: default

// Module 18313 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18314, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
