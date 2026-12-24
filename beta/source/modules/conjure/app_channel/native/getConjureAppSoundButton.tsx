// Module ID: 14271
// Function ID: 14272
// Name: getConjureAppSoundButton
// Dependencies: [1114, 4497, 6989, 13400, 10104, 6114, 2]
// Exports: default, getConjureAppSoundToggle

// Module 14271 (getConjureAppSoundButton)
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6114 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10104 */;
import VoiceXIcon2 from "VoiceXIcon" /* 13400 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

function showDeviceSilencedToast() {
  let intl;
  const obj = { text: intl.string(_modDef4497.W8Q9fy), icon: VoiceXIcon2.VoiceXIcon };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  intl = intl2.intl;
  open("CONJURE_APP_CHANNEL_DEVICE_SILENCED", obj);
}
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/getConjureAppSoundButton.tsx");

export default function getConjureAppSoundButton(arg0, arg1) {
  let VoiceXIcon;
  let closure_0;
  let closure_1;
  _require = arg0;
  importDefault = arg1;
  const intl = require("intl").intl;
  const string = intl.string;
  const tmp3 = _modDef4497;
  const obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(id, !stateFromStores);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6989).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13400).VoiceXIcon;
  }
  return obj;
};
export function getConjureAppSoundToggle(id, userMuted, stateFromStores) {
  let VoiceNormalIcon2;
  _require = id;
  importDefault = tmp;
  const intl = require("intl").intl;
  const string = intl.string;
  const tmp4 = _modDef4497;
  const stringResult = string(userMuted || stateFromStores ? tmp4.bd0Ufh : tmp4.dxBzpe);
  if (userMuted || stateFromStores) {
    const VoiceNormalIcon = tmp2(6989).VoiceNormalIcon;
  } else {
    const VoiceXIcon = tmp2(13400).VoiceXIcon;
  }
  if (userMuted || stateFromStores) {
    VoiceNormalIcon2 = tmp2(13400).VoiceXIcon;
  } else {
    VoiceNormalIcon2 = tmp2(6989).VoiceNormalIcon;
  }
  function onPress() {
    const obj = FramesActionCreatorsDefault;
    return obj.setFrameUserMuted(id, !stateFromStores);
  }
  let obj = { IconComponent: VoiceNormalIcon2, accessibilityLabel: stringResult, onPress };
  if (stateFromStores) {
    onPress = showDeviceSilencedToast;
  }
  return obj;
}
