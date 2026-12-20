// Module ID: 16164
// Function ID: 16165
// Name: GroupAvatar
// Dependencies: [19, 17, 5300, 21, 5299, 575, 5827, 5432, 671, 5306, 16165, 6777, 563, 1661, 5853, 5838, 5848, 6023, 2]
// Exports: default, getTileCountTextStyle

// Module 16164 (GroupAvatar)
import react_native from "react-native" /* 17 */;
import react2 from "react" /* 19 */;
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import shared from "shared" /* 5306 */;
import SemanticColorContext from "SemanticColorContext" /* 5432 */;
import Text_Text from "Text/Text" /* 5827 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const react_mod = react2;

let metroImportDefault;
let metroRequire;
function getTileSlot(arg0) {
  let tmp;
  let tmp2;
  let tmp3;
  [tmp, tmp2, tmp3] = arg0;
  const diff = 29 - tmp3 / 2;
  return { translateY: tmp - diff, translateX: tmp2 - diff, scale: 1, size: tmp3 };
}
function getBaseTileColorStyles(themeContext) {
  let internal3;
  let internal4;
  let obj4;
  let obj5;
  const theme = themeContext.theme;
  const obj = { gradient: null };
  const obj2 = SemanticColorContext;
  const merged = Object.assign(obj2.getSemanticColorContextFromThemeContext(themeContext));
  const tmp2 = _modDef671;
  const internal = nativeDefault.internal;
  const tmp2Result = tmp2(internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, obj));
  const tmp4 = _modDef671;
  const internal2 = nativeDefault.internal;
  const tmp4Result = tmp4(internal2.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_MOD_NORMAL, obj));
  const mix = _modDef671.mix;
  _modDef671;
  const alphaResult = tmp4Result.alpha(1);
  const mixResult = mix(tmp2Result, alphaResult, tmp4Result.alpha(), "rgb");
  const hexResult = mixResult.hex();
  const obj3 = { background: obj4, border: obj5, ring: { borderColor: hexResult }, count: { backgroundColor: hexResult } };
  obj4 = { backgroundColor: internal3.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_MOD_SUBTLE, obj) };
  internal3 = nativeDefault.internal;
  obj5 = { borderColor: internal4.resolveSemanticColor(theme, nativeDefault.colors.BORDER_MUTED, obj) };
  internal4 = nativeDefault.internal;
  return obj3;
}
function AnimatedContainer(scale) {
  let children;
  let items4;
  let style;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  scale = scale.scale;
  const translateX = scale.translateX;
  const translateY = scale.translateY;
  const animateOnMount = scale.animateOnMount;
  let sharedValue;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  ({ style, children } = scale);
  const tmp = closure_13();
  let obj = scale(translateY[12]);
  let items = [sharedValue3];
  const stateFromStores = obj.useStateFromStores(items, () => sharedValue3.useReducedMotion);
  let num = 1;
  const useSharedValue = scale(translateY[13]).useSharedValue;
  scale(translateY[13]);
  if (animateOnMount) {
    num = 0;
  }
  sharedValue = useSharedValue(num);
  let num2 = 0;
  const useSharedValue2 = tmp2(tmp3[13]).useSharedValue;
  scale(translateY[13]);
  if (!animateOnMount) {
    num2 = translateY;
  }
  sharedValue2 = useSharedValue2(num2);
  let num3 = 0;
  const useSharedValue3 = tmp2(tmp3[13]).useSharedValue;
  scale(translateY[13]);
  if (!animateOnMount) {
    num3 = translateX;
  }
  sharedValue3 = useSharedValue3(num3);
  let result = scale;
  const useSharedValue4 = tmp2(tmp3[13]).useSharedValue;
  scale(translateY[13]);
  if (animateOnMount) {
    result = scale / 2;
  }
  sharedValue4 = useSharedValue4(result);
  items1 = [sharedValue, sharedValue4, sharedValue2, sharedValue3, scale, translateY, translateX];
  const effect = sharedValue.useEffect(() => {
    const result = sharedValue.set(1);
    const result1 = sharedValue4.set(scale);
    const result2 = sharedValue2.set(translateY);
    const result3 = sharedValue3.set(translateX);
  }, items1);
  const items2 = [closure_19, , , , , , , , , ];
  const useAnimatedStyle = tmp2(tmp3[13]).useAnimatedStyle;
  scale(translateY[13]);
  items2[1] = scale(translateY[14]).withTiming;
  items2[2] = sharedValue;
  items2[3] = stateFromStores;
  items2[4] = sharedValue3;
  items2[5] = scale(translateY[15]).withSpring;
  items2[6] = closure_12;
  items2[7] = sharedValue2;
  items2[8] = sharedValue4;
  items2[9] = closure_11;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items2;
  class GroupAvatarTsx1 {
    constructor() {
      let items;
      let value;
      let value3;
      let value4;
      const obj = { opacity: _undefined(_undefined2.get()), transform: items };
      if (c2) {
        value = _undefined3.get();
      } else {
        value = _undefined4(_undefined3.get(), c5);
      }
      items = [{ translateX: value }, , ];
      if (c2) {
        value3 = _undefined5.get();
      } else {
        value3 = _undefined4(_undefined5.get(), c5);
      }
      items[1] = { translateY: value3 };
      if (c2) {
        value4 = _undefined6.get();
      } else {
        value4 = _undefined4(_undefined6.get(), c8);
      }
      items[2] = { scale: value4 };
      return obj;
    }
  }
  const items3 = [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25];
  GroupAvatarTsx1.__closure = items3;
  GroupAvatarTsx1.__workletHash = 10803845888973;
  GroupAvatarTsx1.__initData = tmp16;
  const animatedStyle = useAnimatedStyle(GroupAvatarTsx1);
  const obj2 = { style: items4, children };
  items4 = [tmp.avatarContainer, style, animatedStyle];
  return sharedValue4(translateX(translateY[13]).View, obj2);
}
function GroupMemberCount(backgroundStyle) {
  let count;
  let items4;
  let obj3;
  let obj4;
  ({ count, size } = backgroundStyle);
  let fontScale;
  backgroundStyle = backgroundStyle.backgroundStyle;
  let tmp = closure_13();
  const items = [size];
  const memo = react.useMemo(() => {
    let obj2;
    let tmp2;
    if (null != size) {
      const obj = { wrapper: obj2, inner: size };
      obj2 = { width: 60, left: (c9 + size) / 2 - 60, alignItems: "flex-end" };
      size = { width: "auto", height: "auto", minWidth: size, minHeight: size, paddingHorizontal: 2, borderRadius: nativeDefault.radii.round };
      tmp2 = obj;
    }
    return tmp2;
  }, items);
  let tmp3 = size;
  let obj = size(fontScale[16]);
  const tmp4 = fontScale;
  fontScale = obj.useFontScale();
  items1 = [memo, fontScale];
  const memo1 = react.useMemo(() => {
    let tmp;
    if (null != memo) {
      let tmp3;
      if (fontScale > 2) {
        const tmp7 = Text_Text.TextStyleSheet[c10];
        tmp3 = { fontSize: 2 * tmp7.fontSize, lineHeight: 2 * tmp7.lineHeight };
        const obj = { fontSize: 2 * tmp7.fontSize, lineHeight: 2 * tmp7.lineHeight };
      }
      tmp = tmp3;
    }
    return tmp;
  }, items1);
  let str = "body-sm/semibold";
  if (count < 100) {
    str = "body-md/semibold";
  }
  let str2 = "+";
  let tmp7 = count;
  let str3 = "+";
  let tmp8;
  let num;
  if (null != memo) {
    const _HermesInternal = HermesInternal;
    const combined = `+` + count;
    const tmp9 = c10;
    if (count > 99) {
      str2 = ">";
      count = 99;
    }
    num = 1;
    tmp7 = count;
    str3 = str2;
    str = tmp9;
    tmp8 = combined;
  }
  const items2 = [tmp.avatarWrapper, ];
  let wrapper;
  if (memo != null) {
    wrapper = memo.wrapper;
  }
  let obj2 = { style: items2, children: closure_6(View, obj3) };
  items2[1] = wrapper;
  const items3 = [tmp.overflowCount, backgroundStyle, ];
  let inner;
  if (memo != null) {
    inner = memo.inner;
  }
  items3[2] = inner;
  obj3 = { style: items3, children: closure_7(tmp3(tmp4[6]).Text, obj4) };
  obj4 = { variant: str, lineClamp: num, accessibilityLabel: tmp8, allowFontScaling: null == memo1, style: memo1, children: items4 };
  items4 = [str3, tmp7];
  return closure_6(View, obj2);
}
function GroupMemberAvatar(guildId) {
  let obj2;
  let tmp10;
  guildId = guildId.guildId;
  const user = guildId.user;
  size = guildId.size;
  const backgroundStyle = guildId.backgroundStyle;
  const tmp = closure_13();
  const items = [guildId, user];
  const memo = react.useMemo(() => {
    let avatarSource;
    const obj = user;
    if (user != null) {
      avatarSource = obj.getAvatarSource(guildId, false, 32);
    }
    return avatarSource;
  }, items);
  items1 = [size];
  const memo1 = react.useMemo(() => {
    let size1;
    let tmp2;
    if (null != size) {
      const sum = tmp + 4;
      const result = (c9 - sum) / 2;
      const obj = { wrapper: size, inner: size1 };
      size = { width: sum, height: sum, borderRadius: sum / 2, top: result, left: result };
      size1 = { width: size, height: size, borderRadius: size / 2 };
      tmp2 = obj;
    }
    return tmp2;
  }, items1);
  let tmp5Result = null;
  if (null != memo) {
    const items2 = [tmp.avatarWrapper, backgroundStyle, ];
    let wrapper;
    const tmp6 = View;
    if (memo1 != null) {
      wrapper = memo1.wrapper;
    }
    let obj = { style: items2, children: closure_6(tmp10, obj2) };
    items2[2] = wrapper;
    const items3 = [tmp.avatar, ];
    let inner;
    tmp10 = user(size[17]);
    if (memo1 != null) {
      inner = memo1.inner;
    }
    obj2 = { style: items3, source: memo };
    items3[1] = inner;
    tmp5Result = tmp5(tmp6, obj);
  }
  return tmp5Result;
}
let react = react_mod;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const createElement = react2.createElement;
let c9 = 38;
let c10 = "footnote/semibold";
let closure_11 = { damping: 30, stiffness: 400 };
let closure_12 = { damping: 30, stiffness: 400 };
let closure_13 = createStyles.createStyles(() => {
  let size1;
  let size2;
  let size3;
  const obj = { groupContainer: { position: "relative" }, tileLayoutDirection: { direction: "ltr" }, shadowContainer: { borderRadius: nativeDefault.radii.sm }, shadowContainerBackground: {}, shadowContainerBackgroundLight: { opacity: 0.4 }, shadowContainerBackgroundDark: { opacity: 0.15 }, gradientContainer: size, gradientDimOverlay: { position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }, gradientImageBorder: size1, avatarContainer: size2, avatar: { width: 32, height: 32, position: "absolute", borderRadius: 16 }, avatarWrapper: { position: "absolute", width: v38, height: v38, justifyContent: "center", alignItems: "center", borderRadius: 19 }, overflowCount: size3, tileBackgroundLight: { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_52 }, tileBorder: { borderWidth: 1 }, tileSize: { width: 60, height: 60 }, avatarRing: { borderWidth: 2 }, avatarRingDark: { borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 }, avatarRingLight: { borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 }, countBackgroundDark: { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 }, countBackgroundLight: { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 }, countAboveAvatars: { zIndex: 1 } };
  ({ borderRadius: nativeDefault.radii.sm });
  size = { width: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE, height: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE, overflow: "hidden", borderRadius: nativeDefault.radii.sm };
  size1 = { width: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE, height: nativeDefault.modules.mobile.GROUP_AVATAR_SIZE, borderRadius: nativeDefault.radii.sm, position: "absolute" };
  size2 = { position: "absolute", top: "50%", left: "50%", width: v38, height: v38, marginTop: -19, marginLeft: -19 };
  size3 = { width: v38, height: v38, position: "absolute", borderRadius: 19, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, display: "flex", alignItems: "center", justifyContent: "center" };
  ({ backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_52 });
  ({ borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 });
  ({ borderWidth: 2, borderColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 });
  ({ backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_24 });
  ({ backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_WHITE_72 });
  return obj;
});
let items = [{ translateY: 0, translateX: 0, scale: 1 }, { translateY: 0, translateX: 0, scale: 0 }, { translateY: 0, translateX: 0, scale: 0 }, { translateY: 0, translateX: 0, scale: 0 }];
let items1 = [items, , , ];
let items2 = [{ translateY: -14, translateX: -14, scale: 0.75 }, { translateY: 12, translateX: 12, scale: 0.875 }, { translateY: 0, translateX: 0, scale: 0 }, { translateY: 0, translateX: 0, scale: 0 }];
items1[1] = items2;
let items3 = [{ translateY: -4, translateX: 16, scale: 0.75 }, { translateY: 14, translateX: -14, scale: 0.875 }, { translateY: -18, translateX: -12, scale: 0.625 }, { translateY: 0, translateX: 0, scale: 0 }];
items1[2] = items3;
let items4 = [{ translateY: -14, translateX: -14, scale: 0.875 }, { translateY: 14, translateX: 14, scale: 0.875 }, { translateY: -18, translateX: 18, scale: 0.625 }, { translateY: 18, translateX: -18, scale: 0.625 }];
items1[3] = items4;
const length = [0, 3, 1, 2];
let items5 = [[15, 15, 28]];
let items6 = [items5, , , ];
let items7 = [[7, 7, 20], [25, 25, 26]];
items6[1] = items7;
let items8 = [[5, 10, 18], [15, 31, 22], [29, 5, 24]];
items6[2] = items8;
const items9 = [[5, 5, 22], [7, 33, 18], [33, 7, 18], [31, 31, 22]];
items6[3] = items9;
let closure_17 = items6.map((item) => {
  let mapped = item;
  let closure_0 = item;
  const arr2 = length;
  if (item.length === length.length) {
    mapped = arr2.map((item) => closure_0[item]);
  }
  return mapped.map(getTileSlot);
});
let closure_19 = { code: "(function GroupAvatarTsx1(){let[withTiming,opacityAnimation,useReducedMotion,translateXAnimation,withSpring,SPRING_OPTIONS_POSITION,translateYAnimation,scaleAnimation,SPRING_OPTIONS_SCALE]=this.__closure;return{opacity:withTiming(opacityAnimation.get()),transform:[{translateX:useReducedMotion?translateXAnimation.get():withSpring(translateXAnimation.get(),SPRING_OPTIONS_POSITION)},{translateY:useReducedMotion?translateYAnimation.get():withSpring(translateYAnimation.get(),SPRING_OPTIONS_POSITION)},{scale:useReducedMotion?scaleAnimation.get():withSpring(scaleAnimation.get(),SPRING_OPTIONS_SCALE)}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/shared_components/GroupAvatar.tsx");

export default function GroupAvatar(users) {
  let closure_3;
  let guildId;
  let items3;
  let items5;
  let items8;
  let primaryColor;
  let showBackground;
  let theme;
  let tmp17Result;
  users = users.users;
  ({ guildId: importDefault, showBackground } = users);
  if (showBackground === undefined) {
    showBackground = false;
  }
  let ref;
  let closure_8;
  let c9;
  let num;
  let animateOnMount;
  let tmp = closure_13();
  react = tmp;
  const tmp3 = showBackground;
  let obj = users(showBackground[9]);
  const themeContext = obj.useThemeContext();
  ({ primaryColor, theme } = themeContext);
  let obj2 = users(showBackground[9]);
  let shadowContainerBackground = obj2.isThemeLight(theme) ? tmp.shadowContainerBackgroundLight : tmp.shadowContainerBackgroundDark;
  let tmp5 = importDefault;
  let tmp6 = require("useDockBoxShadow");
  const tmp6Result = tmp6(users(tmp3[5]).Shadow.SHADOW_HIGH);
  const boxShadow = tmp6Result;
  let obj3 = react;
  let items = [showBackground, themeContext, tmp, tmp6Result];
  const memo = react.useMemo(() => {
    let internal;
    let items2;
    let tmp;
    if (showBackground) {
      let tmp9;
      const theme = themeContext.theme;
      const primaryColor = themeContext.primaryColor;
      const tmp6 = getBaseTileColorStyles(themeContext);
      const obj = { boxShadow };
      const items = [closure_3.tileBorder, tmp6.border];
      if (null == primaryColor) {
        const obj2 = { background: tmp6.background, border: items, ring: items1, count: items2 };
        items1 = [obj, closure_3.avatarRing, tmp6.ring];
        items2 = [obj, tmp6.count];
        tmp9 = obj2;
      } else {
        const obj3 = { background: null, border: null, ring: null, count: null };
        const obj4 = shared;
        if (obj4.isThemeLight(theme)) {
          obj3.background = closure_3.tileBackgroundLight;
          obj3.border = items;
          const items3 = [obj, closure_3.avatarRingLight];
          obj3.ring = items3;
          const items4 = [obj, closure_3.countBackgroundLight];
          obj3.count = items4;
          tmp9 = obj3;
        } else {
          const obj5 = { backgroundColor: internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_MOD_STRONG) };
          internal = nativeDefault.internal;
          obj3.background = obj5;
          obj3.border = items;
          const items5 = [obj, closure_3.avatarRingDark];
          obj3.ring = items5;
          const items6 = [obj, closure_3.countBackgroundDark];
          obj3.count = items6;
          tmp9 = obj3;
        }
      }
      tmp = tmp9;
    }
    return tmp;
  }, items);
  let background;
  if (memo != null) {
    background = memo.background;
  }
  if (background == null) {
    if (null == primaryColor) {
      shadowContainerBackground = tmp.shadowContainerBackground;
    }
    background = shadowContainerBackground;
  }
  ref = obj3.useRef(false);
  const effect = obj3.useEffect(() => {
    ref.current = true;
  }, []);
  const arr3 = showBackground ? closure_17 : items1;
  closure_8 = users.length > 4;
  const diff = users.length - 3;
  c9 = diff;
  num = 2;
  const arr4 = arr3[Math.max(Math, 0, Math.min(Math, arr3.length - 1, users.length - 1))];
  if (10 <= diff) {
    num = 1;
  }
  animateOnMount = tmp5(tmp3[11])(ref);
  const tmp14 = ref;
  let tmp15 = themeContext;
  items1 = [tmp.groupContainer, ];
  let tmp16;
  const mapped = arr4.map((size, index) => {
    let countAboveAvatars;
    let ring;
    if (null == users[index]) {
      return null;
    } else {
      let tmp14Result;
      const obj = { key: users[index].id, animateOnMount, style: countAboveAvatars };
      const merged = Object.assign(size);
      countAboveAvatars = undefined;
      const tmp5 = createElement;
      const tmp6 = AnimatedContainer;
      if (closure_8 && index === num) {
        if (showBackground) {
          countAboveAvatars = closure_3.countAboveAvatars;
        }
      }
      if (closure_8 && index === num) {
        const obj2 = { count, backgroundStyle: count, size: size.size };
        count = undefined;
        const tmp19 = GroupMemberCount;
        if (memo != null) {
          count = memo.count;
        }
        tmp14Result = tmp14(tmp19, obj2);
      } else {
        const obj3 = { guildId: importDefault, user: users[index], backgroundStyle: ring, size: size.size };
        ring = undefined;
        const tmp15 = GroupMemberAvatar;
        if (memo != null) {
          ring = memo.ring;
        }
        tmp14Result = tmp14(tmp15, obj3);
      }
      return tmp5(tmp6, obj, tmp14Result);
    }
  });
  if (showBackground) {
    let items2 = [, ];
    ({ tileSize: arr6[0], tileLayoutDirection: arr6[1] } = tmp);
    tmp16 = items2;
  }
  let obj4 = { style: items1, children: items8 };
  items1[1] = tmp16;
  let obj5 = { style: items3, children: items5 };
  items3 = [tmp.shadowContainer, background];
  let items4 = [tmp.gradientContainer, ];
  let tileSize;
  if (showBackground) {
    tileSize = tmp.tileSize;
  }
  const obj6 = { style: items4, children: tmp17Result };
  items4[1] = tileSize;
  tmp17Result = null == primaryColor;
  if (tmp17Result) {
    const obj7 = { style: tmp.gradientDimOverlay };
    tmp17Result = tmp17(tmp15, obj7);
  }
  items5 = [memo(tmp15, obj6), ];
  let items6 = [tmp.gradientImageBorder, ];
  let tmp20;
  if (showBackground) {
    const items7 = [tmp.tileSize, ];
    let border;
    if (memo != null) {
      border = memo.border;
    }
    items7[1] = border;
    tmp20 = items7;
  }
  items6[1] = tmp20;
  items5[1] = memo(tmp15, { style: items6 });
  items8 = [tmp14(tmp15, obj5), mapped];
  return tmp14(tmp15, obj4);
};
export function getTileCountTextStyle(arg0) {
  if (arg0 > 2) {
    const tmp4 = Text_Text.TextStyleSheet[c10];
    return { fontSize: 2 * tmp4.fontSize, lineHeight: 2 * tmp4.lineHeight };
  }
}
export { getBaseTileColorStyles };
