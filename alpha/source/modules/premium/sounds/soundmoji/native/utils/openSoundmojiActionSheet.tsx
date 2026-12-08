// Module ID: 12527
// Function ID: 12528
// Name: openSoundmojiActionSheet
// Dependencies: [6689, 5620, 12528, 2124, 2]
// Exports: default

// Module 12527 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6689 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2124);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(12528, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
