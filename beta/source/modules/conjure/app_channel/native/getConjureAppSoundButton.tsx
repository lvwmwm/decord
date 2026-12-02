// Module ID: 11573
// Function ID: 11574
// Name: getConjureAppSoundButton
// Dependencies: [1112, 4284, 7225, 10460, 10055, 2]
// Exports: default

// Module 11573 (getConjureAppSoundButton)
import _modDef4284 from "module_4284" /* 4284 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10055 */;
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
  const tmp3 = _modDef4284;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(7225).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(10460).VoiceXIcon;
  }
  return obj;
};
