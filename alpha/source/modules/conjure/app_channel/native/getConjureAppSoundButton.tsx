// Module ID: 14040
// Function ID: 14041
// Name: getConjureAppSoundButton
// Dependencies: [1114, 4462, 6921, 13165, 10018, 2]
// Exports: default

// Module 14040 (getConjureAppSoundButton)
import _modDef4462 from "module_4462" /* 4462 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10018 */;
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
  const tmp3 = _modDef4462;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6921).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13165).VoiceXIcon;
  }
  return obj;
};
