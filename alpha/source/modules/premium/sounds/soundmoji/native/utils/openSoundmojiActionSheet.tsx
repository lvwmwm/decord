// Module ID: 12353
// Function ID: 12354
// Name: openSoundmojiActionSheet
// Dependencies: [6646, 5581, 12354, 2123, 2]
// Exports: default

// Module 12353 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6646 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2123);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(12354, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
