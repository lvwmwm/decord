// Module ID: 13831
// Function ID: 13832
// Name: getConjureAppSoundButton
// Dependencies: [1113, 4379, 6820, 12903, 9895, 2]
// Exports: default

// Module 13831 (getConjureAppSoundButton)
import _modDef4379 from "module_4379" /* 4379 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9895 */;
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
  const tmp3 = _modDef4379;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6820).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(12903).VoiceXIcon;
  }
  return obj;
};
