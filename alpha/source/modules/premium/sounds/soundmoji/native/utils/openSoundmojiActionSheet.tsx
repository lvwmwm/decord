// Module ID: 12421
// Function ID: 12422
// Name: openSoundmojiActionSheet
// Dependencies: [6712, 5645, 12422, 2124, 2]
// Exports: default

// Module 12421 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6712 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2124);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(12422, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
