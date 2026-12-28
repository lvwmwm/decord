// Module ID: 19527
// Function ID: 19528
// Name: ConjureActiveUsersFacepile
// Dependencies: [19, 17, 5399, 21, 1662, 5398, 575, 19528, 504, 5951, 14073, 5598, 5925, 1189, 2]
// Exports: default

// Module 19527 (ConjureActiveUsersFacepile)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import _mod1662 from "module_1662" /* 1662 */;
import timing_timing from "timing/timing" /* 5951 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const _modDef1662 = _mod1662;
let obj1, obj6, obj7, obj8, set;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
function BouncingAvatar(index) {
  let Avatar;
  let cycleMs;
  let guildId;
  let obj2;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let user;
  index = index.index;
  let num = 6;
  ({ user, guildId, cycleMs } = index);
  if (index % 2 === 0) {
    num = -6;
  }
  let items = [closure_15, cycleMs, index, 110, c8, , , , , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[5] = _mod1662.interpolate;
  items[6] = closure_9;
  items[7] = closure_10;
  items[8] = CLAMP;
  items[9] = closure_11;
  items[10] = closure_12;
  items[11] = num;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  c8 = undefined;
  let c9;
  let c10;
  [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  class ConjureActiveUsersFacepileTsx1 {
    constructor() {
      result = (closure_0.get() - closure_1 * closure_2 + closure_3) % closure_3;
      obj = { transform: null };
      obj1 = { translateY: closure_4(result, closure_5, closure_6, closure_7) };
      items = [, , , ];
      items[0] = obj1;
      obj6 = { scaleX: closure_4(result, closure_5, closure_8, closure_7) };
      items[1] = obj6;
      obj7 = { scaleY: closure_4(result, closure_5, closure_9, closure_7) };
      items[2] = obj7;
      obj8 = { rotate: null };
      items1 = [0, 0];
      items1[2] = closure_10;
      items1[3] = -0.35 * closure_10;
      items1[4] = -0.45 * closure_10;
      items1[5] = 0;
      obj8.rotate = "" + closure_4(result, closure_5, items1, closure_7) + "deg";
      items[3] = obj8;
      obj.transform = items;
      return obj;
    }
  }
  let items1 = [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  ConjureActiveUsersFacepileTsx1.__closure = items1;
  ConjureActiveUsersFacepileTsx1.__workletHash = 16707104616742;
  ConjureActiveUsersFacepileTsx1.__initData = tmp4;
  const animatedStyle = useAnimatedStyle(ConjureActiveUsersFacepileTsx1);
  let obj = { style: animatedStyle, children: metroRequire(Avatar, obj2) };
  View = _modDef1662.View;
  obj2 = { size: native.AvatarSizes.XSMALL, user, guildId, animate: false };
  Avatar = tmp(1189).Avatar;
  return metroRequire(View, obj);
}
let View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let c8 = 5600;
let closure_9 = [0, 112, 308, 504, 672, 840];
let closure_10 = [0, 0.5, -6, 0.5, -2.5, 0];
let closure_11 = [1, 1.09, 0.93, 1.07, 0.97, 1];
let closure_12 = [1, 0.89, 1.09, 0.92, 1.04, 1];
const CLAMP = _mod1662.Extrapolation.CLAMP;
let createStyles = createStyles_mod;
let obj = { facepile: obj2, more: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", justifyContent: "center", height: nativeDefault.space.PX_24, minWidth: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
let closure_14 = createStyles(obj);
let closure_15 = { code: "(function ConjureActiveUsersFacepileTsx1(){let[cycleMs,index,STAGGER_MS,CYCLE_MS,interpolate,HOP_STOPS_MS,HOP_Y,CLAMP,HOP_SCALE_X,HOP_SCALE_Y,tilt]=this.__closure;const localMs=(cycleMs.get()-index*STAGGER_MS+CYCLE_MS)%CYCLE_MS;const translateY=interpolate(localMs,HOP_STOPS_MS,HOP_Y,CLAMP);const scaleX=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_X,CLAMP);const scaleY=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_Y,CLAMP);const rotate=interpolate(localMs,HOP_STOPS_MS,[0,0,tilt,tilt*-0.35,tilt*-0.45,0],CLAMP);return{transform:[{translateY:translateY},{scaleX:scaleX},{scaleY:scaleY},{rotate:rotate+\"deg\"}]};})" };
let result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx");

export default function ConjureActiveUsersFacepile(projectId) {
  let animate;
  let duration;
  let guildId;
  let items2;
  let items3;
  let obj5;
  let require;
  let tmp3Result;
  let useReducedMotion;
  ({ guildId: require, animate } = projectId);
  projectId = projectId.projectId;
  if (animate === undefined) {
    animate = true;
  }
  let num = projectId.maxAvatars;
  if (num === undefined) {
    num = 3;
  }
  let sharedValue;
  animate = undefined;
  let tmp = closure_14();
  const arr = sharedValue(animate[7])(projectId);
  let obj = require("get initialized");
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let obj2 = require("module_1662");
  sharedValue = obj2.useSharedValue(0);
  if (animate) {
    animate = arr.length > 0;
  }
  if (animate) {
    animate = !stateFromStores;
  }
  const items1 = [sharedValue, animate];
  const effect = react.useEffect(() => {
    let fn;
    const tmp = animate;
    if (tmp) {
      set = sharedValue.set;
      const withDelay = _mod1662.withDelay;
      _mod1662;
      const withRepeat = _mod1662.withRepeat;
      _mod1662;
      const obj2 = { duration, easing: _mod1662.Easing.linear };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      const result = set(withDelay(900, withRepeat(withTiming(duration, obj2), -1, false)));
      fn = () => {
        const obj = require("module_1662");
        return obj.cancelAnimation(sharedValue);
      };
    } else {
      let obj = _mod1662;
      obj.cancelAnimation(sharedValue);
      const result1 = sharedValue.set(0);
    }
    return fn;
  }, items1);
  if (0 === arr.length) {
    return null;
  } else {
    const tmp13 = globalThis;
    const _Math = Math;
    const bound = Math.max(1, num);
    let substr = arr;
    if (arr.length > bound) {
      substr = arr.slice(0, bound - 1);
    }
    const diff = arr.length - substr.length;
    const obj3 = {
      style: tmp.facepile,
      accessible: true,
      "aria-label": tmp3Result.getListSummaryLabel(arr.map((item) => {
          const obj = require("UserUtils");
          return obj.getName(item);
        }), arr.length),
      children: items2
    };
    tmp3Result = require("ListUtils");
    items2 = [
      substr.map((user, index) => {
          const obj = { user, guildId: require, index, cycleMs: sharedValue };
          return metroRequire(BouncingAvatar, obj, user.id);
        }),

    ];
    let tmp10 = null;
    if (diff > 0) {
      const obj4 = { style: tmp.more, children: closure_7(require("Text/Text").Text, obj5) };
      obj5 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-xs/semibold", color: "text-default", children: items3 };
      items3 = ["+", diff];
      tmp10 = closure_6(tmp9, obj4);
    }
    items2[1] = tmp10;
    return closure_7(View, obj3);
  }
};
