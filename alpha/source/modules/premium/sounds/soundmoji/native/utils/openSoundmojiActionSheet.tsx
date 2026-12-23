// Module ID: 13096
// Function ID: 13097
// Name: openSoundmojiActionSheet
// Dependencies: [6908, 5834, 13097, 2128, 2]
// Exports: default

// Module 13096 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6908 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2128);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(13097, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
