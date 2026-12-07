// Module ID: 13757
// Function ID: 13758
// Name: getConjureAppSoundButton
// Dependencies: [1113, 4338, 6769, 12824, 9838, 2]
// Exports: default

// Module 13757 (getConjureAppSoundButton)
import _modDef4338 from "module_4338" /* 4338 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9838 */;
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
  const tmp3 = _modDef4338;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6769).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(12824).VoiceXIcon;
  }
  return obj;
};
