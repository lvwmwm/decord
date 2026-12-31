// Module ID: 19059
// Function ID: 19060
// Name: ConjureActiveUsersFacepile
// Dependencies: [19, 17, 5399, 19060, 21, 1662, 5398, 575, 504, 5952, 11516, 5926, 5978, 19061, 1189, 5599, 1114, 4499, 15318, 2]
// Exports: default

// Module 19059 (ConjureActiveUsersFacepile)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import UserUtils from "UserUtils" /* 5599 */;
import timing_timing from "timing/timing" /* 5952 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15318 */;
import ConjurePreviewActivityProfileCardDefault from "ConjurePreviewActivityProfileCard" /* 19061 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ConjurePreviewPresenceStore from "ConjurePreviewPresenceStore" /* 19060 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const _modDef1662 = _mod1662;
let map, obj1, obj6, obj7, obj8, set;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let size;
let tmp2;
const Text_Text = tmp2(5926);
const useConjureOtherActiveUsers = tmp2(11516);
class ConjureBouncingAvatarPile {
  constructor(animate) {
    let duration;
    let items2;
    let items4;
    let obj5;
    let onPressUser;
    let require;
    let str;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp17;
    let users;
    ({ users, guildId: require, size } = animate);
    if (size === undefined) {
      size = "md";
    }
    let flag = animate.animate;
    if (flag === undefined) {
      flag = true;
    }
    let num = animate.maxAvatars;
    if (num === undefined) {
      num = 3;
    }
    let flag2 = animate.accessible;
    if (flag2 === undefined) {
      flag2 = true;
    }
    ({ activityByUserId: dependencyMap, onPressUser } = animate);
    flag = undefined;
    let tmp = closure_16();
    let tmp2 = require;
    let tmp3 = dependencyMap;
    let obj = get_initialized;
    const items = [flag];
    const stateFromStores = obj.useStateFromStores(items, () => flag.useReducedMotion);
    let obj2 = _mod1662;
    const sharedValue = obj2.useSharedValue(0);
    if (flag) {
      flag = users.length > 0;
    }
    if (flag) {
      flag = !stateFromStores;
    }
    const items1 = [sharedValue, flag];
    const effect = onPressUser.useEffect(() => {
      let fn;
      const tmp = flag;
      if (tmp) {
        set = sharedValue.set;
        const withDelay = _mod1662.withDelay;
        _mod1662;
        const withRepeat = _mod1662.withRepeat;
        _mod1662;
        const obj2 = { duration, easing: _mod1662.Easing.linear };
        const withTiming = timing_timing.withTiming;
        timing_timing;
        const result = set(withDelay(600, withRepeat(withTiming(duration, obj2), -1, false)));
        fn = () => {
          const obj = _mod1662;
          return obj.cancelAnimation(sharedValue);
        };
      } else {
        let obj = _mod1662;
        obj.cancelAnimation(sharedValue);
        const result1 = sharedValue.set(0);
      }
      return fn;
    }, items1);
    if (0 === users.length) {
      return null;
    } else {
      const _Math = Math;
      const bound = Math.max(1, num);
      let substr = users;
      if (users.length > bound) {
        substr = users.slice(0, bound - 1);
      }
      const diff = users.length - substr.length;
      const tmp10 = closure_8;
      const obj3 = { style: tmp.facepile, accessible: tmp13, accessibilityElementsHidden: tmp12, importantForAccessibility: str, "aria-label": tmp14, children: items2 };
      tmp12 = !tmp9;
      tmp13 = tmp12;
      if (null == onPressUser) {
        tmp13 = flag2;
      }
      if (null == onPressUser) {
        tmp12 = !flag2;
      }
      if (null != onPressUser) {
        str = "auto";
      } else {
        str = "no-hide-descendants";
      }
      tmp14 = undefined;
      if (null == onPressUser) {
        if (flag2) {
          const tmp2Result = useConjureOtherActiveUsers;
          let result = tmp2Result.formatConjureActiveUsersLabel(users);
          tmp14 = result;
        }
      }
      items2 = [
        substr.map((id, index) => {
            let fn;
            guildId = id;
            let value;
            const obj = closure_2;
            if (closure_2 != null) {
              value = obj.get(id.id);
            }
            size = value;
            const obj2 = { user: id, guildId, size, index, cycleMs: sharedValue, hasPresence: null != value, onPress: fn };
            fn = undefined;
            const tmp2 = closure_1_7;
            const tmp3 = BouncingAvatar;
            if (null != onPressUser) {
              fn = () => onPressUser(id, size);
            }
            return tmp2(tmp3, obj2, id.id);
          }),

      ];
      let tmp22Result = null;
      if (diff > 0) {
        const items3 = [tmp.more, ];
        let moreSm = "sm" === size;
        const tmp22 = closure_7;
        if (moreSm) {
          moreSm = tmp.moreSm;
        }
        items3[1] = moreSm;
        const obj4 = { style: items3, accessible: null != onPressUser, accessibilityLabel: tmp17, children: tmp10(Text_Text.Text, obj5) };
        tmp17 = undefined;
        if (null != onPressUser) {
          const tmp2Result2 = useConjureOtherActiveUsers;
          let result1 = tmp2Result2.formatConjureActiveUsersLabel(users.slice(substr.length));
          tmp17 = result1;
        }
        obj5 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-xs/semibold", color: "text-default", children: items4 };
        items4 = ["+", diff];
        tmp22Result = tmp22(tmp11, obj4);
      }
      items2[1] = tmp22Result;
      return tmp10(sharedValue, obj3);
    }
  }
}
function BouncingAvatar(arg0) {
  let cycleMs;
  let guildId;
  let hasPresence;
  let index;
  let items2;
  let onPress;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp7;
  let tmp8;
  let tmp9;
  let user;
  ({ user, index, hasPresence, onPress } = arg0);
  ({ guildId, size, cycleMs } = arg0);
  let num = 6;
  const tmp = closure_16();
  if (index % 2 === 0) {
    num = -6;
  }
  let items = [closure_18, cycleMs, index, 110, c9, , , , , , , ];
  const tmp3 = "sm" === size ? closure_12 : closure_11;
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[5] = _mod1662.interpolate;
  items[6] = closure_10;
  items[7] = tmp3;
  items[8] = CLAMP;
  items[9] = closure_13;
  items[10] = closure_14;
  items[11] = num;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  c9 = undefined;
  let c10;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items;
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
  let items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18];
  ConjureActiveUsersFacepileTsx1.__closure = items1;
  ConjureActiveUsersFacepileTsx1.__workletHash = 1737947123590;
  ConjureActiveUsersFacepileTsx1.__initData = tmp7;
  const animatedStyle = useAnimatedStyle(ConjureActiveUsersFacepileTsx1);
  let obj = { style: animatedStyle, children: items2 };
  View = _modDef1662.View;
  const Avatar = tmp4(1189).Avatar;
  const AvatarSizes = tmp4(1189).AvatarSizes;
  const obj2 = { size: tmp2 ? AvatarSizes.SIZE_16 : AvatarSizes.XSMALL, user, guildId, animate: false };
  items2 = [metroImportDefault(Avatar, obj2), ];
  let tmp22Result = null;
  const tmp20 = metroImportAll;
  if (hasPresence) {
    const obj3 = { style: tmp.presenceDot };
    tmp22Result = tmp22(View, obj3);
  }
  items2[1] = tmp22Result;
  const tmp20Result = tmp20(View, obj);
  if (null == onPress) {
    return tmp20Result;
  } else {
    const tmp4Result = UserUtils;
    const name = tmp4Result.getName(user);
    let formatToPlainStringResult = name;
    if (hasPresence) {
      const intl = tmp4(1114).intl;
      const obj4 = { name };
      formatToPlainStringResult = intl.formatToPlainString(tmp21(4499)["N+hGq1"], obj4);
    }
    let obj5 = { onPress, accessibilityRole: "button", accessibilityLabel: formatToPlainStringResult, children: tmp20Result };
    return metroImportDefault(AnimatedPressableOpacityDefault, obj5);
  }
}
let View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let c9 = 5600;
let closure_10 = [0, 112, 308, 504, 672, 840];
let closure_11 = [0, 0.5, -6, 0.5, -2.5, 0];
let closure_12 = [0, 0.5, -4, 0.5, -1.7, 0];
let closure_13 = [1, 1.09, 0.93, 1.07, 0.97, 1];
let closure_14 = [1, 0.89, 1.09, 0.92, 1.04, 1];
const CLAMP = _mod1662.Extrapolation.CLAMP;
let createStyles = createStyles_mod;
let obj = { facepile: obj2, more: obj3, moreSm: obj4, presenceDot: size };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", justifyContent: "center", height: nativeDefault.space.PX_24, minWidth: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj4 = { height: nativeDefault.space.PX_16, minWidth: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_4 };
size = { position: "absolute", right: nativeDefault.space.PX_0, bottom: nativeDefault.space.PX_0, width: nativeDefault.space.PX_8, height: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round, borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE };
const authStore3 = createStyles(obj);
let closure_18 = { code: "(function ConjureActiveUsersFacepileTsx1(){let[cycleMs,index,STAGGER_MS,CYCLE_MS,interpolate,HOP_STOPS_MS,hopY,CLAMP,HOP_SCALE_X,HOP_SCALE_Y,tilt]=this.__closure;const localMs=(cycleMs.get()-index*STAGGER_MS+CYCLE_MS)%CYCLE_MS;const translateY=interpolate(localMs,HOP_STOPS_MS,hopY,CLAMP);const scaleX=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_X,CLAMP);const scaleY=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_Y,CLAMP);const rotate=interpolate(localMs,HOP_STOPS_MS,[0,0,tilt,tilt*-0.35,tilt*-0.45,0],CLAMP);return{transform:[{translateY:translateY},{scaleX:scaleX},{scaleY:scaleY},{rotate:rotate+\"deg\"}]};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx");

export default function ConjureActiveUsersFacepile(projectId) {
  let animate;
  let guildId;
  projectId = projectId.projectId;
  ({ guildId, animate } = projectId);
  if (animate === undefined) {
    animate = true;
  }
  let num = projectId.maxAvatars;
  if (num === undefined) {
    num = 3;
  }
  let stateFromStores;
  let tmp = stateFromStores(11516)(projectId, guildId);
  let obj = projectId(504);
  const items = [ConjurePreviewPresenceStore];
  const items1 = [projectId];
  stateFromStores = obj.useStateFromStores(items, () => ConjurePreviewPresenceStore.getRemoteEntries(projectId), items1);
  const items2 = [stateFromStores];
  const items3 = [projectId];
  const memo = react.useMemo(() => {
    map = new Map();
    for (const item10011 of stateFromStores) {
      let result = map.set(item10011.userId, item10011.activity);
      continue;
    }
    return map;
  }, items2);
  const obj2 = {
    users: tmp,
    guildId,
    animate,
    maxAvatars: num,
    activityByUserId: memo,
    onPressUser: react.useCallback((id, arg1) => {
      let fn;
      let obj = { userId: id.id, localUser: id, renderPreviewActivity: fn };
      fn = undefined;
      const tmp = stateFromStores(dependencyMap[12]);
      if (null != arg1) {
        fn = (style, onClose) => {
          const obj = { projectId, userId: id.id, isSelf: false, style, onClose };
          return metroImportDefault(ConjurePreviewActivityProfileCardDefault, obj);
        };
      }
      tmp(obj);
    }, items3)
  };
  return closure_7(ConjureBouncingAvatarPile, obj2);
};
export { ConjureBouncingAvatarPile };
