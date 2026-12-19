// Module ID: 12931
// Function ID: 12932
// Name: openSoundmojiActionSheet
// Dependencies: [6810, 5736, 12932, 2127, 2]
// Exports: default

// Module 12931 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6810 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2127);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(12932, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
