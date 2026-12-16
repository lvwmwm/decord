// Module ID: 13759
// Function ID: 13760
// Name: getConjureAppSoundButton
// Dependencies: [1113, 4340, 6771, 12826, 9840, 2]
// Exports: default

// Module 13759 (getConjureAppSoundButton)
import _modDef4340 from "module_4340" /* 4340 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9840 */;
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
  const tmp3 = _modDef4340;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6771).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(12826).VoiceXIcon;
  }
  return obj;
};
