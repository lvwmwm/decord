// Module ID: 12332
// Function ID: 12333
// Name: getConjureAppSoundButton
// Dependencies: [1114, 4499, 6992, 12333, 10110, 6117, 2]
// Exports: default, getConjureAppSoundToggle

// Module 12332 (getConjureAppSoundButton)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10110 */;
import VoiceXIcon2 from "VoiceXIcon" /* 12333 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

function showDeviceSilencedToast() {
  let intl;
  const obj = { text: intl.string(_modDef4499.W8Q9fy), icon: VoiceXIcon2.VoiceXIcon };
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
  const tmp3 = _modDef4499;
  const obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(id, !stateFromStores);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6992).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(12333).VoiceXIcon;
  }
  return obj;
};
export function getConjureAppSoundToggle(id, userMuted, stateFromStores) {
  let VoiceNormalIcon2;
  _require = id;
  importDefault = tmp;
  const intl = require("intl").intl;
  const string = intl.string;
  const tmp4 = _modDef4499;
  const stringResult = string(userMuted || stateFromStores ? tmp4.bd0Ufh : tmp4.dxBzpe);
  if (userMuted || stateFromStores) {
    const VoiceNormalIcon = tmp2(6992).VoiceNormalIcon;
  } else {
    const VoiceXIcon = tmp2(12333).VoiceXIcon;
  }
  if (userMuted || stateFromStores) {
    VoiceNormalIcon2 = tmp2(12333).VoiceXIcon;
  } else {
    VoiceNormalIcon2 = tmp2(6992).VoiceNormalIcon;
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
