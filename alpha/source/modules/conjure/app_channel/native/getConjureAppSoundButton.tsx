// Module ID: 13949
// Function ID: 13950
// Name: getConjureAppSoundButton
// Dependencies: [1114, 4451, 6896, 13068, 9990, 2]
// Exports: default

// Module 13949 (getConjureAppSoundButton)
import _modDef4451 from "module_4451" /* 4451 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9990 */;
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
  const tmp3 = _modDef4451;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6896).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13068).VoiceXIcon;
  }
  return obj;
};
