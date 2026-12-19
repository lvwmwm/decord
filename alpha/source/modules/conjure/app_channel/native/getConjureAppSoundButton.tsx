// Module ID: 14108
// Function ID: 14109
// Name: getConjureAppSoundButton
// Dependencies: [1114, 4434, 6893, 13237, 9990, 2]
// Exports: default

// Module 14108 (getConjureAppSoundButton)
import _modDef4434 from "module_4434" /* 4434 */;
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
  const tmp3 = _modDef4434;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6893).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13237).VoiceXIcon;
  }
  return obj;
};
