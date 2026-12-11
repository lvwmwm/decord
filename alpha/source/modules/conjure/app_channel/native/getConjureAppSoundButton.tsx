// Module ID: 13848
// Function ID: 13849
// Name: getConjureAppSoundButton
// Dependencies: [1113, 4381, 6825, 12920, 9906, 2]
// Exports: default

// Module 13848 (getConjureAppSoundButton)
import _modDef4381 from "module_4381" /* 4381 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9906 */;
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
  const tmp3 = _modDef4381;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6825).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(12920).VoiceXIcon;
  }
  return obj;
};
