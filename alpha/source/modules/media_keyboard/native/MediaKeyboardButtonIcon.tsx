// Module ID: 13365
// Function ID: 13366
// Name: MediaKeyboardButtonIcon
// Dependencies: [19, 21, 5898, 1633, 1660, 5857, 6766, 10153, 2]
// Exports: MediaKeyboardButtonIcon

// Module 13365 (MediaKeyboardButtonIcon)
import Fragment from "Fragment" /* 21 */;
import KeyboardTypes from "KeyboardTypes" /* 1633 */;
import _mod1660 from "module_1660" /* 1660 */;
import timing_timing from "timing/timing" /* 5857 */;
import useKeyboardTypeDefault from "useKeyboardType" /* 5898 */;
import timingPresets from "timingPresets" /* 6766 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let obj, obj1;

const jsx = Fragment.jsx;
let closure_4 = { code: "(function MediaKeyboardButtonIconTsx1(){let[keyboard,workletKeyboardTypesMedia,workletKeyboardTypesAppLauncher,withTiming,timingStandard]=this.__closure;const isActive=keyboard===workletKeyboardTypesMedia||keyboard===workletKeyboardTypesAppLauncher;return{transform:[{rotate:withTiming(isActive?'45deg':'0deg',timingStandard)}]};})" };
const result = size.fileFinishedImporting("modules/media_keyboard/native/MediaKeyboardButtonIcon.tsx");

export function MediaKeyboardButtonIcon(arg0) {
  let tmp;
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  if (arg0 == null) {
    let str = "Cannot destructure 'undefined' or 'null'.";
    throw new TypeError("Cannot destructure 'undefined' or 'null'.");
  } else {
    const merged = Object.assign(arg0, undefined);
    const tmp16 = useKeyboardTypeDefault();
    const APP_LAUNCHER = KeyboardTypes.KeyboardTypes.APP_LAUNCHER;
    const MEDIA = KeyboardTypes.KeyboardTypes.MEDIA;
    let items = [closure_4, tmp16, MEDIA, APP_LAUNCHER, , ];
    const useAnimatedStyle = _mod1660.useAnimatedStyle;
    _mod1660;
    items[4] = timing_timing.withTiming;
    items[5] = timingPresets.timingStandard;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    [tmp, tmp2, tmp3, tmp4, tmp5, tmp6] = items;
    const tmp14 = importDefault;
    const tmp17 = require;
    class MediaKeyboardButtonIconTsx1 {
      constructor() {
        tmp = closure_3;
        if (closure_0 === closure_1) {
          str = "45deg";
        } else {
          tmp3 = closure_2;
          str = "0deg";
        }
        obj = { transform: null };
        obj1 = { rotate: tmp(str, closure_4) };
        items = [];
        items[0] = obj1;
        obj.transform = items;
        return obj;
      }
    }
    const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6];
    MediaKeyboardButtonIconTsx1.__closure = items1;
    MediaKeyboardButtonIconTsx1.__workletHash = 17109388469096;
    MediaKeyboardButtonIconTsx1.__initData = tmp;
    const animatedStyle = useAnimatedStyle(MediaKeyboardButtonIconTsx1);
    const View = tmp14(1660).View;
    const obj2 = {};
    const PlusLargeIcon = tmp17(10153).PlusLargeIcon;
    const merged1 = Object.assign(merged);
    return <View style={animatedStyle}>{null}</View>;
  }
}
