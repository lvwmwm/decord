// Module ID: 12761
// Function ID: 12762
// Name: openSoundmojiActionSheet
// Dependencies: [6813, 5740, 12762, 2126, 2]
// Exports: default

// Module 12761 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6813 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2126);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(12762, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
