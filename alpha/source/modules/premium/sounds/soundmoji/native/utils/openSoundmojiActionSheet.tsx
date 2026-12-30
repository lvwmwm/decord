// Module ID: 13196
// Function ID: 13197
// Name: openSoundmojiActionSheet
// Dependencies: [6909, 5835, 13197, 2128, 2]
// Exports: default

// Module 13196 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6909 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2128);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(13197, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
