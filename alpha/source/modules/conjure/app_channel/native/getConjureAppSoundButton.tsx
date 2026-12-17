// Module ID: 14017
// Function ID: 14018
// Name: getConjureAppSoundButton
// Dependencies: [1114, 4454, 6911, 13135, 10002, 2]
// Exports: default

// Module 14017 (getConjureAppSoundButton)
import _modDef4454 from "module_4454" /* 4454 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10002 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/conjure/app_channel/native/getConjureAppSoundButton.tsx");

export default function getConjureAppSoundButton(arg0, arg1) {
  let VoiceXIcon;
  let closure_0;
  let closure_1;
  _require = arg0;
  importDefault = arg1;
  const intl = require("intl").intl;
  const string = intl.string;
  const tmp3 = _modDef4454;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6911).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13135).VoiceXIcon;
  }
  return obj;
};
