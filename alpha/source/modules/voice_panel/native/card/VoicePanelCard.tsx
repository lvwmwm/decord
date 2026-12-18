// Module ID: 20410
// Function ID: 20411
// Name: VoicePanelCard
// Dependencies: [32, 19, 17, 5522, 5916, 5523, 6176, 16111, 11800, 11798, 20311, 11803, 1071, 5521, 11801, 21, 1661, 5855, 5882, 1189, 5327, 575, 504, 12197, 5917, 6806, 1114, 5869, 11799, 1714, 14437, 5552, 16103, 14439, 14436, 20411, 14446, 20412, 20307, 16088, 5881, 5866, 8970, 20413, 6051, 5846, 20415, 13303, 5360, 10059, 7762, 11810, 20391, 20310, 20416, 20417, 5907, 20418, 7119, 5641, 20419, 11802, 20420, 20421, 20422, 20423, 20424, 20425, 20435, 2]

// Module 20410 (VoicePanelCard)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 1189 */;
import _mod1661 from "module_1661" /* 1661 */;
import _mod1714 from "module_1714" /* 1714 */;
import CallConstants from "CallConstants" /* 5521 */;
import useToken from "useToken" /* 5846 */;
import Text_Text from "Text/Text" /* 5855 */;
import spring_spring from "spring/spring" /* 5866 */;
import LinearGradientDefault from "LinearGradient" /* 5882 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5907 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5917 */;
import NativeViewDefault from "NativeView" /* 6806 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 11798 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11799 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11801 */;
import VoicePanelCardConstants from "VoicePanelCardConstants" /* 11803 */;
import StreamActionCreators from "StreamActionCreators" /* 12197 */;
import VoicePanelPIPConstants from "VoicePanelPIPConstants" /* 20311 */;
import VoicePanelUserActionCreators from "VoicePanelUserActionCreators" /* 20413 */;
import computeCardBorderRadiusDefault from "computeCardBorderRadius" /* 20415 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import SoundboardStore from "SoundboardStore" /* 5522 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5916 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5523 */;
import SpeakingStore from "SpeakingStore" /* 6176 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 16111 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11800 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

const module_1661_mod = _mod1661;
let PANEL, currentUserActiveStream, importDefault, set;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_24;
let closure_25;
let closure_26;
let map1;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let size;
let size1;
let tmp;
let tmp15;
let tmp16;
let unpackModuleId;
const roundToNearestPixelDefault = tmp(13303);
function SelfStreamCard(stream) {
  let constants;
  let intl3;
  let items4;
  let items5;
  let str;
  let string2Result;
  let stringResult;
  let tmp6;
  let tmp7;
  let tmp8;
  stream = stream.stream;
  const isFocused = stream.isFocused;
  const sharedCoords = stream.sharedCoords;
  const tmp = closure_32();
  obj = stream(504);
  const items = [ApplicationStreamingStore];
  const stateFromStores = obj.useStateFromStores(items, () => {
    currentUserActiveStream = currentUserActiveStream.getCurrentUserActiveStream();
    let state;
    if (currentUserActiveStream != null) {
      state = currentUserActiveStream.state;
    }
    return state === constants.PAUSED;
  });
  const items1 = [stream];
  const callback = react.useCallback(() => {
    if (null != stream) {
      const stopStream = StreamActionCreators.stopStream;
      StreamActionCreators;
      obj = StreamKeyUtils;
      stopStream(obj.encodeStreamKey(tmp));
    }
  }, items1);
  const items2 = [closure_33, isFocused, sharedCoords];
  let c0;
  let c1;
  [tmp6, tmp7, tmp8] = items2;
  const obj2 = stream(1661);
  class VoicePanelCardTsx1 {
    constructor() {
      let str;
      let num = 16;
      if (c0) {
        num = 0;
      }
      obj = { textAlign: "center", paddingHorizontal: 16, paddingVertical: num, width: str };
      str = "auto";
      if (!c0) {
        str = _undefined.get().width;
      }
      return obj;
    }
  }
  const items3 = [tmp7, tmp8];
  VoicePanelCardTsx1.__closure = items3;
  VoicePanelCardTsx1.__workletHash = 10409373046786;
  VoicePanelCardTsx1.__initData = tmp6;
  const animatedStyle = obj2.useAnimatedStyle(VoicePanelCardTsx1);
  let tmp13 = isFocused;
  const obj3 = { style: tmp.nonUserRoundedCard, children: items4 };
  const tmp12 = NativeViewDefault;
  if (isFocused) {
    const obj4 = { style: tmp.blackBackground };
    tmp13 = isSelf(NativeViewDefault, obj4);
  }
  items4 = [tmp13, , ];
  const obj5 = { style: animatedStyle, variant: str, color: "text-overlay-light", children: stringResult };
  str = "body-sm/semibold";
  const tmp16 = closure_27;
  if (isFocused) {
    str = "body-lg/semibold";
  }
  const intl = tmp2(1114).intl;
  const string = intl.string;
  const t = tmp2(1114).t;
  if (stateFromStores) {
    stringResult = string(t["5q17w5"]);
  } else {
    stringResult = string(t.gMOwov);
  }
  items4[1] = isSelf(tmp16, obj5);
  let tmp10Result = null;
  if (isFocused) {
    const obj6 = { style: tmp.selfStreamFocusedSubtitle, variant: "body-sm/medium", color: "text-overlay-light", children: string2Result };
    const Text = tmp2(5855).Text;
    const intl2 = tmp2(1114).intl;
    const string2 = intl2.string;
    const t2 = tmp2(1114).t;
    const tmp19 = closure_25;
    if (stateFromStores) {
      string2Result = string2(t2.LV1NSN);
    } else {
      string2Result = string2(t2.dKeLGt);
    }
    const obj7 = { children: items5 };
    items5 = [isSelf(Text, obj6), ];
    const obj8 = { size: "lg", variant: "primary-overlay", onPress: callback, text: intl3.string(stream(1114).t.CpkXwZ) };
    const Button = tmp2(5869).Button;
    intl3 = tmp2(1114).intl;
    items5[1] = isSelf(Button, obj8);
    tmp10Result = tmp10(tmp19, obj7);
  }
  items4[2] = tmp10Result;
  return closure_26(tmp12, obj3);
}
function useCardPanelMode() {
  let isDockEnabled;
  let mode;
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  const context = react.useContext(VoicePanelStateContextDefault);
  ({ mode, isDockEnabled } = context);
  const items = [closure_38, isDockEnabled, mode, gesture];
  let c0;
  let c1;
  let c2;
  [tmp2, tmp3, tmp4, tmp5] = items;
  obj = _mod1661;
  class VoicePanelCardTsx4 {
    constructor() {
      tmp = closure_0;
      if (tmp) {
        tmp2 = closure_1;
        if (closure_1.get() === closure_2.PIP) {
          PANEL = closure_2.PANEL;
        }
        return PANEL;
      }
      PANEL = closure_1.get();
      return;
    }
  }
  const items1 = [tmp3, tmp4, tmp5];
  VoicePanelCardTsx4.__closure = items1;
  VoicePanelCardTsx4.__workletHash = 6106186389117;
  VoicePanelCardTsx4.__initData = tmp2;
  return obj.useDerivedValue(VoicePanelCardTsx4);
}
function SpeakingIndicator(arg0) {
  let View2;
  let id;
  let items7;
  let items8;
  let items9;
  let layout;
  let obj5;
  let require;
  let speakingOrPlayingSoundboard;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp53;
  ({ id, userId: require, isSelf, speakingOrPlayingSoundboard, layout } = arg0);
  let tmp = importDefault;
  const focused = react.useContext(VoicePanelStateContextDefault).focused;
  const tmp3 = useCardPanelMode();
  const tmp4 = closure_32();
  obj = useToken;
  const token = obj.useToken(nativeDefault.modules.mobile.VOICE_TILE_BORDER_RADIUS);
  let obj2 = useToken;
  const token1 = obj2.useToken(nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED);
  let obj3 = get_initialized;
  const items = [SoundboardStore];
  const PIP = closure_14.PIP;
  const stateFromStores = obj3.useStateFromStores(items, () => SoundboardStore.isUserPlayingSounds(_require));
  const items1 = [closure_43, tmp3, PIP, focused, id, , , , , ];
  const useAnimatedStyle = _mod1661.useAnimatedStyle;
  items1[5] = spring_spring.withSpring;
  items1[6] = computeCardBorderRadiusDefault;
  items1[7] = isSelf;
  items1[8] = token;
  items1[9] = closure_16;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items1;
  class VoicePanelCardTsx7 {
    constructor() {
      let id1;
      let num2;
      let str;
      let tmp16;
      let tmp7;
      let tmp = _undefined.get() !== c1;
      obj = _undefined;
      if (tmp) {
        const value = _undefined2.get();
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        tmp = id === id;
      }
      let num = 1;
      if (tmp) {
        num = 0;
      }
      const obj2 = { opacity: num, borderRadius: tmp7(num2, tmp16, str) };
      num2 = 0;
      tmp7 = c4;
      if (!tmp) {
        const obj3 = { id, mode: obj.get(), focused: id1, isSelf, defaultBorderRadius };
        const value2 = _undefined2.get();
        id1 = undefined;
        const tmp8 = c5;
        if (value2 != null) {
          id1 = value2.id;
        }
        num2 = tmp8(obj3);
      }
      str = "animate-always";
      tmp16 = c8;
      if (tmp) {
        str = "animate-never";
      }
      return obj2;
    }
  }
  const items2 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
  VoicePanelCardTsx7.__closure = items2;
  VoicePanelCardTsx7.__workletHash = 8480889151754;
  VoicePanelCardTsx7.__initData = tmp11;
  const animatedStyle = useAnimatedStyle(VoicePanelCardTsx7);
  const items3 = [closure_44, tmp3, PIP, focused, id, , , , , , , , , ];
  const useAnimatedStyle2 = _mod1661.useAnimatedStyle;
  _mod1661;
  items3[5] = spring_spring.withSpring;
  items3[6] = computeCardBorderRadiusDefault;
  items3[7] = isSelf;
  items3[8] = token;
  items3[9] = closure_16;
  items3[10] = speakingOrPlayingSoundboard;
  items3[11] = roundToNearestPixelDefault;
  items3[12] = 3;
  items3[13] = 2;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  let c9;
  let c10;
  let c11;
  let c12;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items3;
  class VoicePanelCardTsx8 {
    constructor() {
      let id1;
      let num2;
      let tmp = _undefined.get() === c1;
      obj = _undefined;
      if (!tmp) {
        const value = _undefined2.get();
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        tmp = id === id;
      }
      let num = 0;
      if (!tmp) {
        const obj2 = { id, mode: obj.get(), focused: id1, isSelf, defaultBorderRadius };
        const value2 = _undefined2.get();
        id1 = undefined;
        const tmp8 = c5;
        if (value2 != null) {
          id1 = value2.id;
        }
        num = tmp8(obj2);
      }
      let str = "animate-always";
      let str2 = "animate-always";
      if (tmp) {
        str2 = "animate-never";
      }
      const obj3 = { borderRadius: _undefined(num, c8, str2), borderWidth: _undefined(num2, c8, str) };
      num2 = 0;
      if (!tmp) {
        num2 = 0;
        if (_undefined3.get()) {
          num2 = _undefined4(c11 + c12);
        }
      }
      if (tmp) {
        str = "animate-never";
      }
      return obj3;
    }
  }
  const items4 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
  VoicePanelCardTsx8.__closure = items4;
  VoicePanelCardTsx8.__workletHash = 11224715694217;
  VoicePanelCardTsx8.__initData = tmp23;
  const animatedStyle2 = useAnimatedStyle2(VoicePanelCardTsx8);
  const items5 = [closure_45, tmp3, PIP, focused, id, , , , , , , ];
  const useAnimatedStyle3 = _mod1661.useAnimatedStyle;
  _mod1661;
  items5[5] = spring_spring.withSpring;
  items5[6] = computeCardBorderRadiusDefault;
  items5[7] = isSelf;
  items5[8] = token;
  items5[9] = closure_16;
  items5[10] = speakingOrPlayingSoundboard;
  items5[11] = 3;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items5;
  class VoicePanelCardTsx9 {
    constructor() {
      let id1;
      let num2;
      let tmp = _undefined.get() === c1;
      obj = _undefined;
      if (!tmp) {
        const value = _undefined2.get();
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        tmp = id === id;
      }
      let num = 0;
      if (!tmp) {
        const obj2 = { id, mode: obj.get(), focused: id1, isSelf, defaultBorderRadius };
        const value2 = _undefined2.get();
        id1 = undefined;
        const tmp8 = c5;
        if (value2 != null) {
          id1 = value2.id;
        }
        num = tmp8(obj2);
      }
      let str = "animate-always";
      let str2 = "animate-always";
      if (tmp) {
        str2 = "animate-never";
      }
      const obj3 = { borderRadius: _undefined(num, c8, str2), borderWidth: _undefined(num2, c8, str) };
      num2 = 0;
      if (!tmp) {
        num2 = 0;
        if (_undefined3.get()) {
          num2 = c10;
        }
      }
      if (tmp) {
        str = "animate-never";
      }
      return obj3;
    }
  }
  const items6 = [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
  VoicePanelCardTsx9.__closure = items6;
  VoicePanelCardTsx9.__workletHash = 4471285720002;
  VoicePanelCardTsx9.__initData = tmp39;
  const animatedStyle3 = useAnimatedStyle3(VoicePanelCardTsx9);
  const obj4 = { style: tmp4.speakingIndicatorWrapper, layout, pointerEvents: "none", children: tmp53(View2, obj5) };
  const View = module_1661.View;
  obj5 = { style: items7, layout, children: items9 };
  items7 = [tmp4.speakingIndicatorClip, animatedStyle];
  View2 = module_1661.View;
  const obj6 = { style: items8, layout };
  items8 = [tmp4.speakingIndicatorUnderlay, animatedStyle2];
  items9 = [isSelf(module_1661.View, obj6), ];
  const items10 = [tmp4.speakingIndicatorBar, , ];
  let tmp54 = null;
  const View3 = module_1661.View;
  tmp53 = closure_26;
  if (stateFromStores) {
    tmp54 = { borderColor: token1 };
    const obj7 = { borderColor: token1 };
  }
  items10[1] = tmp54;
  items10[2] = animatedStyle3;
  items9[1] = isSelf(View3, { style: items10, layout });
  return isSelf(View, obj4);
}
function AnimatedWrapper(arg0) {
  let View;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let c4;
  let c6;
  let c7;
  let c8;
  let children;
  let cleanUp;
  let connected;
  let constants;
  let contentDimensions;
  let coords;
  let fn;
  let fn2;
  let focused;
  let guildId;
  let height;
  let id;
  let isDockEnabled;
  let isRTCConnected;
  let isScrollVisible;
  let items24;
  let layoutPhysics;
  let longPressProgress;
  let mountedCards;
  let obj6;
  let pipAvoidanceSpecs;
  let pipCardSize;
  let pipHandoff;
  let safeArea;
  let scale;
  let scrollPosition;
  let sharedVisible;
  let thawing;
  let tmp100;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp104;
  let tmp105;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp118;
  let tmp119;
  let tmp12;
  let tmp120;
  let tmp121;
  let tmp122;
  let tmp123;
  let tmp124;
  let tmp125;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp6Result24;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp79;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp83;
  let tmp84;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp90;
  let tmp91;
  let tmp92;
  let tmp93;
  let tmp94;
  let tmp95;
  let tmp96;
  let tmp97;
  let tmp98;
  let tmp99;
  let transitionState;
  let width;
  let windowDimensions;
  let wrapperDimensions;
  let wrapperOffset;
  ({ cleanUp, id } = arg0);
  ({ isRTCConnected, isScrollVisible, layoutPhysics } = arg0);
  ({ transitionState, sharedVisible } = arg0);
  let analyticsLocations;
  react = undefined;
  focused = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  pipHandoff = undefined;
  let id2;
  let closure_11;
  let sharedValue1;
  let callback1;
  let tmp = layoutPhysics;
  let tmp2 = analyticsLocations;
  ({ children, coords, longPressProgress } = arg0);
  analyticsLocations = layoutPhysics(analyticsLocations[50])().analyticsLocations;
  obj = react;
  const tmp3 = closure_32();
  const context = react.useContext(layoutPhysics(analyticsLocations[28]));
  const channelId = context.channelId;
  ({ contentDimensions, controlsSpecs: c4, focused } = context);
  ({ hideControls: c6, isDockEnabled, mountedCards, safeArea, setFocused: c7, showControls: c8, windowDimensions, wrapperDimensions, wrapperOffset, pipHandoff } = context);
  ({ connected, guildId, pipAvoidanceSpecs, scrollPosition } = context);
  const tmp5 = useCardPanelMode();
  let tmp6 = id;
  let obj2 = id(analyticsLocations[51]);
  const pIPState = obj2.usePIPState();
  const tmp8 = layoutPhysics(analyticsLocations[52])(id, channelId, guildId);
  let obj3 = id(analyticsLocations[52]);
  let tmp9 = tmp8;
  if (!obj3.isStableParticipantWithUser(tmp8)) {
    tmp9 = closure_52;
  }
  isSelf = tmp9.isSelf;
  id2 = tmp9.user.id;
  const PIP = closure_14.PIP;
  let id3 = pIPState.id;
  const tmp11 = closure_14;
  let items = [closure_54, id, id3, tmp5, PIP];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items;
  const tmp6Result = tmp6(tmp2[16]);
  class VoicePanelCardTsx15 {
    constructor() {
      const tmp = c0 === c1 && _undefined.get() === c3;
      return tmp;
    }
  }
  let items1 = [tmp13, tmp14, tmp15, tmp16];
  VoicePanelCardTsx15.__closure = items1;
  VoicePanelCardTsx15.__workletHash = 5416671398270;
  VoicePanelCardTsx15.__initData = tmp12;
  const derivedValue = tmp6Result.useDerivedValue(VoicePanelCardTsx15);
  let items2 = [closure_55, focused, id, tmp5, PIP, scrollPosition];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23] = items2;
  const tmp6Result13 = tmp6(tmp2[16]);
  class VoicePanelCardTsx16 {
    constructor() {
      let num;
      const value = _undefined.get();
      id = undefined;
      if (value != null) {
        id = value.id;
      }
      if (id === c1) {
        num = _undefined3.get();
      } else {
        num = 0;
      }
      return num;
    }
  }
  const items3 = [tmp19, tmp20, tmp21, tmp22, tmp23];
  VoicePanelCardTsx16.__closure = items3;
  VoicePanelCardTsx16.__workletHash = 4820810141640;
  VoicePanelCardTsx16.__initData = tmp18;
  const derivedValue1 = tmp6Result13.useDerivedValue(VoicePanelCardTsx16);
  const items4 = [closure_56, connected, EDGE_GUTTER, safeArea, windowDimensions, contentDimensions, wrapperDimensions];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  let c5;
  [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items4;
  const tmp6Result14 = tmp6(tmp2[16]);
  class VoicePanelCardTsx17 {
    constructor() {
      let maxResult;
      if (_undefined.get()) {
        const _Math = Math;
        const left = _undefined2.get().left;
        maxResult = max(c1, left, (_undefined3.get().width - _undefined4.get().width) / 2);
      } else {
        maxResult = _undefined5.get().drawerWidth / 2;
      }
      return maxResult;
    }
  }
  const items5 = [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
  VoicePanelCardTsx17.__closure = items5;
  VoicePanelCardTsx17.__workletHash = 15075734874118;
  VoicePanelCardTsx17.__initData = tmp25;
  importDefault = tmp8;
  const derivedValue2 = tmp6Result14.useDerivedValue(VoicePanelCardTsx17);
  const tmp6Result15 = tmp6(tmp2[16]);
  const sharedValue = tmp6Result15.useSharedValue(transitionState);
  let tmp34 = channelId(obj.useState(true), 2);
  react = tmp34[1];
  let type;
  const first = tmp34[0];
  const useCallback = obj.useCallback;
  if (tmp8 != null) {
    type = tmp8.type;
  }
  const items6 = [type, id];
  const callback = useCallback((arg0) => {
    type = undefined;
    if (type != null) {
      type = type.type;
    }
    if (type === constants.ACTIVITY) {
      closure_4(arg0 !== id);
    }
  }, items6);
  const items7 = [closure_48, focused];
  c0 = undefined;
  [tmp39, tmp40] = items7;
  const tmp6Result16 = tmp6(tmp2[16]);
  class VoicePanelCardTsx10 {
    constructor() {
      const value = _undefined.get();
      id = undefined;
      if (value != null) {
        id = value.id;
      }
      return id;
    }
  }
  const items8 = [tmp40];
  VoicePanelCardTsx10.__closure = items8;
  VoicePanelCardTsx10.__workletHash = 13460061917882;
  VoicePanelCardTsx10.__initData = tmp39;
  const items9 = [closure_49, , ];
  const useAnimatedReaction = tmp6Result16.useAnimatedReaction;
  items9[1] = tmp6(tmp2[29]).scheduleOnRN;
  items9[2] = callback;
  c0 = undefined;
  c1 = undefined;
  [tmp41, tmp42, tmp43] = items9;
  class VoicePanelCardTsx11 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items10 = [tmp42, tmp43];
  VoicePanelCardTsx11.__closure = items10;
  VoicePanelCardTsx11.__workletHash = 15970315567352;
  VoicePanelCardTsx11.__initData = tmp41;
  const animatedReaction = useAnimatedReaction(VoicePanelCardTsx10, VoicePanelCardTsx11);
  const PIP2 = tmp11.PIP;
  const YEETED = tmp6(tmp2[48]).TransitionStates.YEETED;
  const items11 = [closure_50, tmp5, focused, sharedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp46, tmp47, tmp48, tmp49] = items11;
  const tmp6Result17 = tmp6(tmp2[16]);
  class VoicePanelCardTsx12 {
    constructor() {
      obj = { mode: _undefined.get(), focused: _undefined2.get(), transitionState: _undefined3.get() };
      return obj;
    }
  }
  const items12 = [tmp47, tmp48, tmp49];
  VoicePanelCardTsx12.__closure = items12;
  VoicePanelCardTsx12.__workletHash = 13478324363917;
  VoicePanelCardTsx12.__initData = tmp46;
  const items13 = [closure_51, , , , , , , , ];
  const useAnimatedReaction2 = tmp6Result17.useAnimatedReaction;
  items13[1] = tmp6(tmp2[49]).cheapWorkletShallowEqual;
  items13[2] = PIP2;
  items13[3] = YEETED;
  items13[4] = sharedVisible;
  items13[5] = isScrollVisible;
  items13[6] = tmp6(tmp2[29]).scheduleOnRN;
  items13[7] = cleanUp;
  items13[8] = id;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58] = items13;
  class VoicePanelCardTsx13 {
    constructor(mode, transitionState) {
      const tmp = c0;
      const tmp2 = transitionState;
      if (!tmp(mode, tmp2)) {
        ({ focused, transitionState } = mode);
        mode = mode.mode;
        if (focused != null) {
          id = focused.id;
        }
        if (null == transitionState) {
          if (transitionState !== c2) {
            const result = _undefined.set(1);
          }
        }
        if (transitionState === c2) {
          obj = _undefined;
          if (1 === _undefined.get()) {
            if (_undefined2.get()) {
              const result1 = obj.set(0);
            }
          }
          _undefined3(c6);
        } else {
          let transitionState1;
          if (transitionState != null) {
            transitionState1 = transitionState.transitionState;
          }
          if (transitionState1 === tmp4) {
            const result2 = _undefined.set(1);
          } else if (mode !== c1) {
            if (null == id) {
              const result3 = _undefined.set(1);
            } else if (id !== c7) {
              const result4 = _undefined.set(0);
            } else {
              const result5 = _undefined.set(1);
            }
          }
        }
      }
    }
  }
  const items14 = [tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58];
  VoicePanelCardTsx13.__closure = items14;
  VoicePanelCardTsx13.__workletHash = 9799956040668;
  VoicePanelCardTsx13.__initData = tmp50;
  const animatedReaction2 = useAnimatedReaction2(VoicePanelCardTsx12, VoicePanelCardTsx13);
  const layoutEffect = obj.useLayoutEffect(() => {
    const result = sharedValue.set(transitionState);
  });
  closure_11 = tmp61;
  const tmp6Result18 = tmp6(tmp2[45]);
  const token = tmp6Result18.useToken(tmp(tmp2[21]).modules.mobile.VOICE_TILE_BORDER_RADIUS);
  ({ containerHeight, height, scale, showSecondaryPIP, width } = pIPState);
  const YEETED2 = tmp6(tmp2[48]).TransitionStates.YEETED;
  const items15 = [closure_58, coords, focused, id, tmp61, scale, width, height, , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , ];
  const useAnimatedStyle = tmp6(tmp2[16]).useAnimatedStyle;
  tmp6(tmp2[16]);
  items15[8] = tmp6(tmp2[53]).getScaledPIPContainerHeight;
  items15[9] = containerHeight;
  items15[10] = showSecondaryPIP;
  items15[11] = tmp6(tmp2[53]).getClampedPIPPosition;
  items15[12] = wrapperDimensions;
  items15[13] = windowDimensions;
  items15[14] = safeArea;
  items15[15] = pipAvoidanceSpecs;
  items15[16] = derivedValue1;
  items15[17] = derivedValue2;
  items15[18] = tmp(tmp2[54]);
  items15[19] = contentDimensions;
  items15[20] = sharedValue;
  items15[21] = YEETED2;
  items15[22] = derivedValue;
  items15[23] = tmp(tmp2[46]);
  items15[24] = tmp5;
  items15[25] = isSelf;
  items15[26] = token;
  items15[27] = sharedVisible;
  items15[28] = isRTCConnected;
  items15[29] = 0.75;
  items15[30] = wrapperOffset;
  items15[31] = tmp6(tmp2[16]).withDelay;
  items15[32] = tmp6(tmp2[40]).withTiming;
  items15[33] = closure_31;
  items15[34] = closure_30;
  items15[35] = isScrollVisible;
  items15[36] = closure_57;
  items15[37] = tmp6(tmp2[29]).scheduleOnRN;
  items15[38] = cleanUp;
  items15[39] = isDockEnabled && !isRTCConnected;
  items15[40] = tmp6(tmp2[41]).withSpring;
  items15[41] = layoutPhysics;
  items15[42] = obj;
  items15[43] = SCALE_PHYSICS;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  let c14;
  let c15;
  let c16;
  let c17;
  let c18;
  let c19;
  let c20;
  let c21;
  let c22;
  let c23;
  let c24;
  let c25;
  let c26;
  let c27;
  let c28;
  let c29;
  let c30;
  let c31;
  let c32;
  let c33;
  let c34;
  let c35;
  let c36;
  let c37;
  let c38;
  let c39;
  let c40;
  let c41;
  let c42;
  [tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108] = items15;
  class VoicePanelCardTsx19 {
    constructor() {
      let height2;
      let id1;
      let items2;
      let num;
      let num2;
      let num3;
      let num6;
      let str;
      let sum;
      let tmp18;
      let tmp35;
      let tmp36;
      let tmp37;
      let tmp38;
      let tmp39;
      let tmp40;
      let tmp41;
      let tmp42;
      let width;
      let width2;
      let x;
      let y;
      let zIndex;
      const value = _undefined.get();
      ({ zIndex, width, height, x, y } = value);
      const value6 = _undefined2.get();
      id = undefined;
      if (value6 != null) {
        id = value6.id;
      }
      const tmp4 = c2;
      const tmp6 = c3;
      if (tmp6) {
        const value7 = _undefined4.get();
        const result = c5 * value7;
        height2 = height * value7;
        const obj2 = { height, containerHeight, showSecondaryPIP, scale: value7 };
        size = { pipX: _undefined7.get().pipX, pipY: _undefined7.get().pipY, width: result, height: tmp18, windowDimensions: _undefined8.get(), safeArea: _undefined9.get(), bottomAvoidanceRegion: _undefined10.get().bottom, topAvoidanceRegion: _undefined10.get().top };
        tmp18 = _undefined5(obj2);
        const point = _undefined6(size);
        num = point.x;
        sum = _undefined11.get() + point.y;
        width2 = result;
        num2 = zIndex;
      } else if (null != _undefined2.get()) {
        sum = y;
        num = x;
        height2 = height;
        width2 = width;
        num2 = 0;
        if (id === c2) {
          width2 = _undefined8.get().width;
          height2 = _undefined8.get().height;
          sum = _undefined11.get();
          num2 = 1;
          num = 0;
        }
      } else {
        const sum1 = x + _undefined12.get();
        const obj3 = { contentHeight: _undefined14.get().height, windowHeight: _undefined8.get().height, safeArea: _undefined9.get() };
        const sum2 = y + _undefined13(obj3);
        sum = sum2;
        num = sum1;
        height2 = height;
        width2 = width;
        num2 = zIndex;
        if (_undefined15.get() === c20) {
          sum = sum2 + height / 4;
          num = sum1;
          height2 = height;
          width2 = width;
          num2 = zIndex;
        }
      }
      const obj4 = _undefined16;
      if (_undefined16.get()) {
        num2 = 9001;
      }
      const obj5 = { id: tmp4, mode: _undefined17.get(), focused: id1, isSelf, defaultBorderRadius };
      const value8 = obj.get();
      id1 = undefined;
      const tmp25 = c22;
      if (value8 != null) {
        id1 = value8.id;
      }
      const tmp25Result = tmp25(obj5);
      if (0 !== _undefined18.get()) {
        let num5 = 1;
        if (id !== c2) {
          num5 = 1;
          if (!c27) {
            num5 = c28;
          }
        }
        num3 = num5;
      } else {
        const value9 = obj.get();
        id2 = undefined;
        if (value9 != null) {
          id2 = value9.id;
        }
        num3 = 0;
      }
      const gestureActive = _undefined19.get().gestureActive;
      if (1 === _undefined18.get()) {
        num6 = 1;
      } else {
        const value10 = obj.get();
        let id3;
        if (value10 != null) {
          id3 = value10.id;
        }
        num6 = 0.8;
      }
      let num7 = 100;
      const tmp34 = c30;
      if (obj4.get()) {
        num7 = 0;
      }
      const size1 = { zIndex: tmp34(num7, _undefined20(num2, c32)), opacity: tmp35(num3, tmp36, str, VoicePanelCardTsx18), width: width2, height: height2, transform: items2, borderRadius: _undefined22(tmp25Result, c42) };
      str = "animate-never";
      tmp35 = _undefined20;
      tmp36 = c33;
      if (_undefined21.get()) {
        str = "animate-always";
      }
      const items = [c35, _undefined18, _undefined15, c20, c36, c37];
      [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42] = items;
      class VoicePanelCardTsx18 {
        constructor(arg0) {
          tmp = arg0;
          if (tmp) {
            tmp2 = closure_0;
            num = 0;
            tmp = 0 === closure_0.get();
          }
          if (tmp) {
            tmp3 = closure_1;
            tmp4 = closure_2;
            tmp = closure_1.get() === closure_2;
          }
          if (tmp) {
            tmp5 = closure_3;
            tmp6 = closure_4;
            tmp7 = closure_3(closure_4);
          }
          return;
        }
      }
      const items1 = [tmp38, tmp39, tmp40, tmp41, tmp42];
      VoicePanelCardTsx18.__closure = items1;
      VoicePanelCardTsx18.__workletHash = 13179666060711;
      VoicePanelCardTsx18.__initData = tmp37;
      let tmp43 = num;
      if (!gestureActive) {
        tmp43 = num;
        if (!c38) {
          tmp43 = _undefined22(num, c40, "respect-motion-settings");
        }
      }
      items2 = [{ translateX: tmp43 }, , ];
      let tmp47 = sum;
      if (!gestureActive) {
        tmp47 = sum;
        if (!c38) {
          tmp47 = _undefined22(sum, c40, "respect-motion-settings");
        }
      }
      items2[1] = { translateY: tmp47 };
      items2[2] = { scale: _undefined22(num6, c41) };
      ({ scale: _undefined22(num6, c41) });
      return size1;
    }
  }
  const items16 = [tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108];
  VoicePanelCardTsx19.__closure = items16;
  VoicePanelCardTsx19.__workletHash = 7069865340821;
  VoicePanelCardTsx19.__initData = tmp65;
  const animatedStyle = useAnimatedStyle(VoicePanelCardTsx19);
  let obj4 = {
    gesturesEnabled: first,
    longPressProgress,
    onSingleTap() {
      unpackModuleId(id);
      if (_undefined.get().mode === VoicePanelControlsModes.HIDDEN) {
        _undefined4({ debounce: true });
      } else {
        _undefined2({ debounce: true });
      }
    },
    onDoubleTap: fn,
    onLongPress: fn2
  };
  const tmpResult = tmp(tmp2[55]);
  const tmp6Result20 = tmp6(tmp2[52]);
  if (tmp6Result20.isStableActivityParticipant(tmp8)) {
    fn = () => {
      const value = focused.get();
      id = undefined;
      if (value != null) {
        id = value.id;
      }
      if (id !== id) {
        _undefined3(tmp3);
      } else {
        _undefined3(null);
      }
    };
  } else if (isSelf) {
    tmp6(tmp2[52]);
  }
  fn2 = undefined;
  if (null != id2) {
    fn2 = () => {
      authStore2(id, id2);
      obj = { userId: id2, channelId, isVoiceContext: true, sourceAnalyticsLocations: analyticsLocations };
      showUserProfileActionSheetDefault(obj);
    };
  }
  const items17 = [pipHandoff, id, tmp61];
  const tmpResultResult = tmpResult(obj4);
  const layoutEffect1 = obj.useLayoutEffect(() => {
    pipHandoff.syncCardPIPLayout(id, closure_11);
  }, items17);
  const items18 = [pipHandoff, id];
  const effect = obj.useEffect(() => () => pipHandoff.removeCard(id), items18);
  const tmp6Result22 = tmp6(tmp2[16]);
  sharedValue1 = tmp6Result22.useSharedValue(0);
  const items19 = [pipHandoff, id];
  callback1 = obj.useCallback(() => pipHandoff.setCardArrivedInPIP(id), items19);
  const items20 = [tmp61, layoutPhysics, sharedValue1, callback1];
  const effect1 = obj.useEffect(() => {
    let tmp11;
    let tmp12;
    let tmp13;
    const tmp = closure_11;
    if (tmp) {
      const result = sharedValue1.set(0);
      set = sharedValue1.set;
      const items = [closure_59, , ];
      const withSpring = spring_spring.withSpring;
      items[1] = _mod1714.scheduleOnRN;
      items[2] = callback1;
      let c0;
      let c1;
      [tmp11, tmp12, tmp13] = items;
      class VoicePanelCardTsx20 {
        constructor(arg0) {
          if (true === arg0) {
            _undefined(c1);
          }
        }
      }
      const items1 = [tmp12, tmp13];
      VoicePanelCardTsx20.__closure = items1;
      VoicePanelCardTsx20.__workletHash = 1749161961019;
      VoicePanelCardTsx20.__initData = tmp11;
      const result1 = set(withSpring(1, tmp7, "animate-always", VoicePanelCardTsx20));
      return () => {
        obj = id(analyticsLocations[16]);
        return obj.cancelAnimation(sharedValue1);
      };
    }
  }, items20);
  ({ thawing, pipCardSize } = pipHandoff.cardThaw);
  const items21 = [closure_60, tmp61, pipCardSize, tmp10, thawing, , , ];
  const tmp6Result23 = tmp6(tmp2[57]);
  const voicePanelGridAlignmentCardRef = tmp6Result23.useVoicePanelGridAlignmentCardRef(id);
  const useCallback2 = obj.useCallback;
  items21[5] = tmp6(tmp2[41]).withSpring;
  items21[6] = layoutPhysics;
  items21[7] = wrapperOffset;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp118, tmp119, tmp120, tmp121, tmp122, tmp123, tmp124, tmp125] = items21;
  class VoicePanelCardTsx21 {
    constructor(currentOriginX) {
      let size2;
      let str;
      size = { originX: currentOriginX.currentOriginX, originY: currentOriginX.currentOriginY, width: currentOriginX.currentWidth, height: currentOriginX.currentHeight };
      const tmp = c0;
      if (tmp) {
        const size1 = { width: null, height: null };
        ({ targetWidth: obj2.width, targetHeight: obj2.height } = currentOriginX);
        let result = _undefined.set(size1);
      }
      const tmp4 = c2;
      if (tmp4) {
        str = "animate-never";
      } else {
        str = "respect-motion-settings";
      }
      obj = {
        animations: size2,
        initialValues: size,
        callback() {
          const value = closure_1_6.get();
          let gestureActive = value.gestureActive;
          obj = closure_1_6;
          if (!gestureActive) {
            gestureActive = 0 === value.y;
          }
          if (!gestureActive) {
            const result = obj.set({ gestureActive: false, x: 0, y: 0 });
          }
        }
      };
      size2 = { originX: _undefined3(currentOriginX.targetOriginX, c5, str), originY: _undefined3(currentOriginX.targetOriginY, c5, str), width: _undefined3(currentOriginX.targetWidth, c5, str), height: _undefined3(currentOriginX.targetHeight, c5, str) };
      return obj;
    }
  }
  const items22 = [tmp119, tmp120, tmp121, tmp122, tmp123, tmp124, tmp125];
  VoicePanelCardTsx21.__closure = items22;
  VoicePanelCardTsx21.__workletHash = 7671746057522;
  VoicePanelCardTsx21.__initData = tmp118;
  const items23 = [tmp10, tmp61, layoutPhysics, pipCardSize, thawing, wrapperOffset];
  const callback2 = useCallback2(VoicePanelCardTsx21, items23);
  let obj5 = { gesture: tmpResultResult, children: isSelf(View, obj6) };
  const GestureDetector = tmp6(tmp2[58]).GestureDetector;
  obj6 = { ref: voicePanelGridAlignmentCardRef, nativeID: tmp6Result24.getExternalPipTileNativeId("card", id), style: items24, layout: callback2, children };
  View = tmp(tmp2[16]).View;
  items24 = [tmp3.positionWrapper, animatedStyle];
  tmp6Result24 = tmp6(tmp2[59]);
  return isSelf(GestureDetector, obj5);
}
let react = react_mod;
const StyleSheet = react_native.StyleSheet;
const Pressable = react_native.Pressable;
({ clearStreamVolumeMovedHint: unpackModuleId, consumeStreamVolumeMovedHint: closure_12 } = StreamVolumeMovedStore);
({ VoicePanelCTACard: map1, VoicePanelModes: closure_14, MODE_CHANGE_PHYSICS: closure_15, SPEAKING_PHYSICS: closure_16, VoicePanelCardItemType: closure_17 } = VoicePanelConstants);
const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
const VoicePanelPIPModes = VoicePanelPIPConstants.VoicePanelPIPModes;
const EDGE_GUTTER = VoicePanelCardConstants.EDGE_GUTTER;
const ApplicationStreamStates = Constants.ApplicationStreamStates;
const ParticipantTypes = CallConstants.ParticipantTypes;
const SCALE_PHYSICS = MorphablePanelConstants.SCALE_PHYSICS;
({ jsx: closure_24, Fragment: closure_25, jsxs: closure_26 } = Fragment);
let module_1661 = module_1661_mod;
let closure_27 = module_1661.createAnimatedComponent(Text_Text.Text);
module_1661 = module_1661_mod;
const LinearGradient = module_1661.createAnimatedComponent(LinearGradientDefault);
let tmp6 = native.AVATAR_SIZE_MAP[native.AvatarSizes.XXLARGE];
let obj = { stiffness: 150 };
let merged = Object.assign(SCALE_PHYSICS);
let closure_30 = { duration: 200 };
let closure_31 = { duration: 0 };
let createStyles = createStyles_mod;
let obj2 = { positionWrapper: rect, userRoundedCard: { position: "absolute", top: -4, left: -4, bottom: -4, right: -4 }, userRoundedCardContent: obj3, nonUserRoundedCard: size, blackBackground: obj4, selfStreamFocusedSubtitle: { textAlign: "center", marginTop: 4, marginBottom: 40 }, avatarImageMaskStyles: obj5, avatarPlaceholder: size1, image: { maxWidth: 80, maxHeight: 80 }, speakingIndicatorWrapper: obj6, speakingIndicatorClip: obj7, speakingIndicatorUnderlay: obj8, speakingIndicatorBar: obj9 };
rect = { position: "absolute", top: 0, left: 0, overflow: "hidden", backgroundColor: nativeDefault.colors.BLACK };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.unsafe_rawColors.PRIMARY_800 };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
size = { position: "absolute", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", backgroundColor: nativeDefault.colors.VOICE_VIDEO_VIDEO_TILE_BACKGROUND };
obj4 = { backgroundColor: "black" };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj5 = { position: "relative", borderRadius: nativeDefault.radii.round, overflow: "hidden" };
size1 = { width: tmp6, height: tmp6, borderRadius: nativeDefault.radii.round, backgroundColor: "rgba(0,0,0,0.3)" };
obj6 = {};
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { overflow: "hidden" };
const merged4 = Object.assign(StyleSheet.absoluteFillObject);
obj8 = { borderColor: nativeDefault.colors.BLACK };
const merged5 = Object.assign(StyleSheet.absoluteFillObject);
obj9 = { borderColor: nativeDefault.colors.STATUS_SPEAKING };
const merged6 = Object.assign(StyleSheet.absoluteFillObject);
let closure_32 = createStyles(obj2);
let closure_33 = { code: "(function VoicePanelCardTsx1(){let[isFocused,sharedCoords]=this.__closure;return{textAlign:'center',paddingHorizontal:16,paddingVertical:isFocused?0:16,width:isFocused?'auto':sharedCoords.get().width};})" };
let closure_35 = { code: "(function VoicePanelCardTsx2(){let[focused,id]=this.__closure;var _focused$get;return((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)===id;})" };
let closure_36 = { code: "(function VoicePanelCardTsx3(isFocused,lastIsFocused){let[scheduleOnRN,setIsFocused]=this.__closure;if(isFocused!==lastIsFocused){scheduleOnRN(setIsFocused,isFocused);}})" };
let closure_37 = react.memo(function AnimatedStreamCard(arg0) {
  let focused;
  let id;
  let intl;
  let intl2;
  let intl3;
  let isScrollVisible;
  let items7;
  let layout;
  let longPressProgress;
  let mode;
  let obj7;
  let sharedCoords;
  let streamGuildId;
  let streamId;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp4Result;
  let tmp8;
  let tmp9;
  let userId;
  let userNick;
  ({ id, userId } = arg0);
  ({ streamId, streamGuildId } = arg0);
  ({ sharedCoords, layout } = arg0);
  let setFocused;
  ({ userNick, isSelf, isScrollVisible, longPressProgress } = arg0);
  const context = react.useContext(streamGuildId(setFocused[28]));
  setFocused = context.setFocused;
  ({ focused, mode } = context);
  obj = userId(setFocused[22]);
  const items = [ApplicationStreamingStore];
  const items1 = [userId, streamGuildId];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    obj = { stream: ApplicationStreamingStore.getStreamForUser(userId, streamGuildId), activeStream: ApplicationStreamingStore.getActiveStreamForUser(userId, streamGuildId) };
    return obj;
  }, items1);
  const stream = stateFromStoresObject.stream;
  const activeStream = stateFromStoresObject.activeStream;
  const items2 = [stream, setFocused];
  const callback = react.useCallback(() => {
    if (null != stream) {
      obj = StreamActionCreators;
      obj.watchStream(stream, { forceMultiple: true });
      const obj2 = StreamKeyUtils;
      setFocused(obj2.encodeStreamKey(stream));
    }
  }, items2);
  [tmp8, tmp9] = stream(react.useState(false), 2);
  stream(react.useState(false), 2);
  const items3 = [closure_35, focused, id];
  let c0;
  let c1;
  [tmp11, tmp12, tmp13] = items3;
  const tmp10 = userId(setFocused[16]);
  class VoicePanelCardTsx2 {
    constructor() {
      const value = _undefined.get();
      let id;
      if (value != null) {
        id = value.id;
      }
      return id === c1;
    }
  }
  const items4 = [tmp12, tmp13];
  VoicePanelCardTsx2.__closure = items4;
  VoicePanelCardTsx2.__workletHash = 10075488097657;
  VoicePanelCardTsx2.__initData = tmp11;
  const items5 = [closure_36, , ];
  const useAnimatedReaction = tmp10.useAnimatedReaction;
  items5[1] = userId(setFocused[29]).scheduleOnRN;
  items5[2] = tmp9;
  c0 = undefined;
  c1 = undefined;
  [tmp14, tmp15, tmp16] = items5;
  class VoicePanelCardTsx3 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items6 = [tmp15, tmp16];
  VoicePanelCardTsx3.__closure = items6;
  VoicePanelCardTsx3.__workletHash = 10405109597495;
  VoicePanelCardTsx3.__initData = tmp14;
  const animatedReaction = useAnimatedReaction(VoicePanelCardTsx2, VoicePanelCardTsx3);
  const tmpResult = streamGuildId(setFocused[30]);
  const tmpResultResult = tmpResult(userId(setFocused[31]).MediaEngineContextTypes.STREAM, userId);
  if (isSelf) {
    let obj2 = { sharedCoords, stream, isFocused: tmp8 };
    return isSelf(SelfStreamCard, obj2);
  } else if (null == activeStream) {
    const obj3 = { mode, stream, onPress: callback, disabled: false, layout };
    return isSelf(userId(setFocused[32]).VoicePanelStreamPreview, obj3);
  } else {
    if (null == tmpResultResult) {
      if (activeStream.state !== ApplicationStreamStates.FAILED) {
        if (activeStream.state === ApplicationStreamStates.ENDED) {
          const obj4 = { stream: activeStream, removeSplashImage: !tmp8, type: userId(setFocused[33]).VideoEmptyTypes.STREAM_ENDED, style: StyleSheet.absoluteFill };
          const tmpResult4 = streamGuildId(setFocused[33]);
          return isSelf(tmpResult4, obj4);
        } else {
          let tmp22;
          if (activeStream.state === ApplicationStreamStates.RECONNECTING) {
            const obj5 = { title: intl.string(userId(setFocused[26]).t["pdFFK+"]) };
            const StreamTextOverlay = tmp4(tmp2[34]).StreamTextOverlay;
            intl = tmp4(tmp2[26]).intl;
            tmp22 = isSelf(StreamTextOverlay, obj5);
          } else {
            tmp22 = null;
            if (activeStream.state === ApplicationStreamStates.PAUSED) {
              const obj6 = { title: intl2.string(userId(setFocused[26]).t["5q17w5"]), subtext: intl3.formatToPlainString(userId(setFocused[26]).t.meVVlb, obj7) };
              const StreamTextOverlay2 = tmp4(tmp2[34]).StreamTextOverlay;
              intl2 = tmp4(tmp2[26]).intl;
              intl3 = tmp4(tmp2[26]).intl;
              obj7 = { username: userNick };
              tmp22 = isSelf(StreamTextOverlay2, obj6);
            }
          }
          const obj8 = { layout, id, streamId, userId, streamKey: tmp4Result.encodeStreamKey(activeStream), isScrollVisible, videoSpinnerContext: userId(setFocused[36]).VideoSpinnerContext.REMOTE_STREAM, sharedCoords, isCamera: false, paused: activeStream.state === ApplicationStreamStates.PAUSED };
          const tmp23 = closure_26;
          const tmp24 = closure_25;
          const tmpResult5 = streamGuildId(setFocused[35]);
          if (streamId == null) {
            streamId = null;
          }
          const obj9 = { children: items7 };
          tmp4Result = userId(setFocused[24]);
          items7 = [isSelf(tmpResult5, obj8), tmp22, ];
          const obj10 = { streamKey: id, longPressProgress };
          items7[2] = isSelf(streamGuildId(setFocused[37]), obj10);
          return tmp23(tmp24, obj9);
        }
      }
    }
    const obj11 = { avError: tmpResultResult, stream: activeStream, removeSplashImage: !tmp8, type: userId(setFocused[33]).VideoEmptyTypes.STREAM_FAILED, style: StyleSheet.absoluteFill };
    const tmpResult6 = streamGuildId(setFocused[33]);
    return isSelf(tmpResult6, obj11);
  }
});
let closure_38 = { code: "(function VoicePanelCardTsx4(){let[isDockEnabled,mode,VoicePanelModes]=this.__closure;return isDockEnabled&&mode.get()===VoicePanelModes.PIP?VoicePanelModes.PANEL:mode.get();})" };
let closure_40 = { code: "(function VoicePanelCardTsx5(){let[withTiming,isRinging,CONNECTING_OPACITY,backgroundColor]=this.__closure;return{opacity:withTiming(isRinging?CONNECTING_OPACITY:1,{duration:100},'animate-always'),backgroundColor:backgroundColor};})" };
let closure_41 = { code: "(function VoicePanelCardTsx6(){let[withSpring,mode,workletVoicePanelModesPip,layoutPhysics]=this.__closure;return{transform:[{scale:withSpring(mode.get()===workletVoicePanelModesPip?64/80:1,layoutPhysics)}]};})" };
let closure_42 = react.memo(function AnimatedUserCardInner(guildId) {
  let View2;
  let View4;
  let avatarDecoration;
  let avatarURI;
  let isRinging;
  let items5;
  let items6;
  let items7;
  let layout;
  let layoutPhysics;
  let obj4;
  let obj8;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp23Result;
  let tmp27;
  let tmp27Result3;
  let tmp27Result4;
  let tmp29;
  let tmp8;
  let tmp9;
  let userId;
  ({ layout, avatarURI, avatarDecoration, userId } = guildId);
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  ({ isRinging, layoutPhysics } = guildId);
  let tmp = closure_32();
  obj = react;
  let tmp2 = guildId;
  const controlsSpecs = react.useContext(guildId(channelId[28])).controlsSpecs;
  const tmp4 = useCardPanelMode();
  const tmp5 = guildId(channelId[38])({ userId, guildId, avatarURI, location: "VoicePanelCard-native" });
  const gradientStops = tmp5.gradientStops;
  const backgroundColor = tmp5.backgroundColor;
  const MobileRequestToStreamExperiment = userId(channelId[39]).MobileRequestToStreamExperiment;
  let str = guildId;
  const useConfig = MobileRequestToStreamExperiment.useConfig;
  if (guildId == null) {
    str = "";
  }
  const enabled = useConfig({ guildId: str, location: "VoicePanelCard" }).enabled;
  let items = [closure_40, , , , ];
  const useAnimatedStyle = tmp6(tmp3[16]).useAnimatedStyle;
  userId(channelId[16]);
  items[1] = userId(channelId[40]).withTiming;
  items[2] = isRinging;
  items[3] = 0.75;
  items[4] = backgroundColor;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp8, tmp9, tmp10, tmp11, tmp12] = items;
  class VoicePanelCardTsx5 {
    constructor() {
      let num = 1;
      const tmp = c0;
      if (c1) {
        num = c2;
      }
      obj = { opacity: tmp(num, { duration: 100 }, "animate-always"), backgroundColor };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10, tmp11, tmp12];
  VoicePanelCardTsx5.__closure = items1;
  VoicePanelCardTsx5.__workletHash = 3534867939077;
  VoicePanelCardTsx5.__initData = tmp8;
  const animatedStyle = useAnimatedStyle(VoicePanelCardTsx5);
  const PIP = closure_14.PIP;
  const items2 = [closure_41, , , , ];
  const useAnimatedStyle2 = tmp6(tmp3[16]).useAnimatedStyle;
  userId(channelId[16]);
  items2[1] = userId(channelId[41]).withSpring;
  items2[2] = tmp4;
  items2[3] = PIP;
  items2[4] = layoutPhysics;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
  class VoicePanelCardTsx6 {
    constructor() {
      let items;
      let num = 1;
      if (_undefined.get() === c2) {
        num = 0.8;
      }
      obj = { transform: items };
      items = [{ scale: tmp(num, c3) }];
      ({ scale: _undefined(num, c3) });
      return obj;
    }
  }
  const items3 = [tmp16, tmp17, tmp18, tmp19];
  VoicePanelCardTsx6.__closure = items3;
  VoicePanelCardTsx6.__workletHash = 7187534430189;
  VoicePanelCardTsx6.__initData = tmp15;
  let cachedSourceFromURI;
  const animatedStyle2 = useAnimatedStyle2(VoicePanelCardTsx6);
  if (null != avatarURI) {
    const tmp6Result4 = userId(channelId[42]);
    cachedSourceFromURI = tmp6Result4.getCachedSourceFromURI(avatarURI);
  }
  const items4 = [guildId, channelId, userId, controlsSpecs];
  const callback = obj.useCallback(() => {
    let tmp2 = null != guildId;
    const tmp = guildId;
    if (tmp2) {
      tmp2 = null != channelId;
    }
    if (tmp2) {
      tmp2 = null != userId;
    }
    if (tmp2) {
      tmp2 = controlsSpecs.get().mode !== VoicePanelControlsModes.HIDDEN;
    }
    if (tmp2) {
      obj = VoicePanelUserActionCreators;
      const result = obj.openVoicePanelUserActionSheet(tmp, channelId, userId);
    }
  }, items4);
  if (null != avatarDecoration) {
    const obj2 = { source: cachedSourceFromURI, size: tmp6(tmp3[19]).AvatarSizes.XXLARGE, avatarDecoration };
    const Avatar = tmp6(tmp3[19]).Avatar;
    tmp23Result = isSelf(Avatar, obj2);
    tmp27 = isSelf;
  } else {
    size = { source: cachedSourceFromURI, resizeMode: "stretch", width: 80, height: 80, style: tmp.image };
    const tmp2Result = tmp2(channelId[44]);
    tmp23Result = tmp23(tmp2Result, size);
    tmp27 = tmp23;
  }
  const obj3 = { style: tmp.userRoundedCard, layout, children: tmp29(View2, obj4) };
  const View = tmp2(tmp3[16]).View;
  obj4 = { style: items5, layout, children: items6 };
  items5 = [tmp.userRoundedCardContent, animatedStyle];
  let tmp27Result = null;
  View2 = tmp2(tmp3[16]).View;
  tmp29 = closure_26;
  if (null != gradientStops) {
    const obj5 = { colors: gradientStops, start: { x: 0, y: 0 }, end: { x: 0, y: 1 }, style: StyleSheet.absoluteFill, layout, pointerEvents: "none" };
    tmp27Result = tmp27(LinearGradient, obj5);
  }
  items6 = [tmp27Result, ];
  if (null == cachedSourceFromURI) {
    const obj6 = { style: tmp.avatarPlaceholder };
    tmp27Result3 = tmp27(tmp2(tmp3[25]), obj6);
  } else {
    const obj7 = { layout, children: tmp27(View4, obj8) };
    const View3 = tmp2(tmp3[16]).View;
    let prop;
    View4 = tmp2(tmp3[16]).View;
    if (null == avatarDecoration) {
      prop = tmp.avatarImageMaskStyles;
    }
    obj8 = { style: items7, children: tmp27Result4 };
    items7 = [prop, animatedStyle2];
    tmp27Result4 = tmp23Result;
    if (enabled) {
      const obj9 = { onPress: callback, children: tmp23Result };
      tmp27Result4 = tmp27(Pressable, obj9);
    }
    tmp27Result3 = tmp27(View3, obj7);
  }
  items6[1] = tmp27Result3;
  return tmp27(View, obj3);
});
let closure_43 = { code: "(function VoicePanelCardTsx7(){let[mode,workletVoicePanelModesPip,focused,id,withSpring,computeCardBorderRadius,isSelf,defaultBorderRadius,SPEAKING_PHYSICS]=this.__closure;var _focused$get,_focused$get2;const disable=mode.get()!==workletVoicePanelModesPip&&((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)===id;return{opacity:disable?0:1,borderRadius:withSpring(disable?0:computeCardBorderRadius({id:id,mode:mode.get(),focused:(_focused$get2=focused.get())===null||_focused$get2===void 0?void 0:_focused$get2.id,isSelf:isSelf,defaultBorderRadius:defaultBorderRadius}),SPEAKING_PHYSICS,!disable?'animate-always':'animate-never')};})" };
let closure_44 = { code: "(function VoicePanelCardTsx8(){let[mode,workletVoicePanelModesPip,focused,id,withSpring,computeCardBorderRadius,isSelf,defaultBorderRadius,SPEAKING_PHYSICS,speakingOrPlayingSoundboard,roundToNearestPixel,SPEAKING_BORDER_SIZE,SPEAKING_INSET]=this.__closure;var _focused$get,_focused$get2;const disable=mode.get()===workletVoicePanelModesPip||((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)===id;return{borderRadius:withSpring(!disable?computeCardBorderRadius({id:id,mode:mode.get(),focused:(_focused$get2=focused.get())===null||_focused$get2===void 0?void 0:_focused$get2.id,isSelf:isSelf,defaultBorderRadius:defaultBorderRadius}):0,SPEAKING_PHYSICS,!disable?'animate-always':'animate-never'),borderWidth:withSpring(!disable&&speakingOrPlayingSoundboard.get()?roundToNearestPixel(SPEAKING_BORDER_SIZE+SPEAKING_INSET):0,SPEAKING_PHYSICS,!disable?'animate-always':'animate-never')};})" };
let closure_45 = { code: "(function VoicePanelCardTsx9(){let[mode,workletVoicePanelModesPip,focused,id,withSpring,computeCardBorderRadius,isSelf,defaultBorderRadius,SPEAKING_PHYSICS,speakingOrPlayingSoundboard,SPEAKING_BORDER_SIZE]=this.__closure;var _focused$get,_focused$get2;const disable=mode.get()===workletVoicePanelModesPip||((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)===id;return{borderRadius:withSpring(!disable?computeCardBorderRadius({id:id,mode:mode.get(),focused:(_focused$get2=focused.get())===null||_focused$get2===void 0?void 0:_focused$get2.id,isSelf:isSelf,defaultBorderRadius:defaultBorderRadius}):0,SPEAKING_PHYSICS,!disable?'animate-always':'animate-never'),borderWidth:withSpring(!disable&&speakingOrPlayingSoundboard.get()?SPEAKING_BORDER_SIZE:0,SPEAKING_PHYSICS,!disable?'animate-always':'animate-never')};})" };
let closure_47 = react.memo(function LazySpeakingIndicator(id) {
  let speaking;
  let userPlayingSounds;
  let tmp = id(react.useState(() => {
    let isSpeakingResult = SpeakingStore.isSpeaking(id.id);
    const tmp = id;
    if (!isSpeakingResult) {
      isSpeakingResult = SoundboardStore.isUserPlayingSounds(tmp.id);
    }
    return isSpeakingResult;
  }), 2);
  const first = tmp[0];
  let closure_2 = tmp[1];
  id = id.id;
  const items = [first, id];
  const effect = react.useEffect(() => {
    const tmp = first;
    if (!tmp) {
      let flag = false;
      const result = SpeakingStore.addConditionalChangeListener(() => {
        const isSpeakingResult = speaking.isSpeaking(id);
        let flag = !isSpeakingResult;
        if (isSpeakingResult) {
          closure_1_2(true);
          flag = false;
        }
        return flag;
      }, false);
      const result1 = SoundboardStore.addConditionalChangeListener(() => {
        const isUserPlayingSoundsResult = userPlayingSounds.isUserPlayingSounds(id);
        let flag = !isUserPlayingSoundsResult;
        if (isUserPlayingSoundsResult) {
          closure_1_2(true);
          flag = false;
        }
        return flag;
      }, false);
    }
  }, items);
  let tmp4 = null;
  if (first) {
    obj = {};
    const merged = Object.assign(id);
    tmp4 = isSelf(SpeakingIndicator, obj);
  }
  return tmp4;
});
let closure_48 = { code: "(function VoicePanelCardTsx10(){let[focused]=this.__closure;var _focused$get;return(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id;})" };
let closure_49 = { code: "(function VoicePanelCardTsx11(focusedId,previous){let[scheduleOnRN,handleFocusedParticipantChange]=this.__closure;if(focusedId===previous)return;scheduleOnRN(handleFocusedParticipantChange,focusedId);})" };
let closure_50 = { code: "(function VoicePanelCardTsx12(){let[mode,focused,sharedTransitionState]=this.__closure;return{mode:mode.get(),focused:focused.get(),transitionState:sharedTransitionState.get()};})" };
let closure_51 = { code: "(function VoicePanelCardTsx13(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPip,workletTransitionStatesYeeted,sharedVisible,isScrollVisible,scheduleOnRN,cleanUp,id]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{mode:mode,focused:focused,transitionState:transitionState}=props;const isPIPMode=mode===workletVoicePanelModesPip;const manuallyFocusedId=focused===null||focused===void 0?void 0:focused.id;if(previous==null&&transitionState!==workletTransitionStatesYeeted){sharedVisible.set(1);}else if(transitionState===workletTransitionStatesYeeted){if(sharedVisible.get()===1&&isScrollVisible.get()){sharedVisible.set(0);}else{scheduleOnRN(cleanUp);}}else if((previous===null||previous===void 0?void 0:previous.transitionState)===workletTransitionStatesYeeted){sharedVisible.set(1);}else if(!isPIPMode){if(manuallyFocusedId==null){sharedVisible.set(1);}else{if(manuallyFocusedId!==id){sharedVisible.set(0);}else{sharedVisible.set(1);}}}})" };
let closure_52 = { isSelf: false, hasVideo: false, user: { id: "isArray" } };
let items = [{ code: "(function layoutTransitionFunction_VoicePanelCardTsx14(values,physics,disableAnimation=false){let[withSpring]=this.__closure;const shouldAnimate=!disableAnimation?'respect-motion-settings':'animate-never';return{animations:{originX:withSpring(values.targetOriginX,physics,shouldAnimate),originY:withSpring(values.targetOriginY,physics,shouldAnimate),width:withSpring(values.targetWidth,physics,shouldAnimate),height:withSpring(values.targetHeight,physics,shouldAnimate)},initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight}};})" }, spring_spring.withSpring];
let c0;
[tmp15, tmp16] = items;
function layoutTransitionFunction(originX, arg1) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  let str = "respect-motion-settings";
  if (flag) {
    str = "animate-never";
  }
  obj = { animations: size, initialValues: { originX: originX.currentOriginX, originY: originX.currentOriginY, width: originX.currentWidth, height: originX.currentHeight } };
  size = { originX: _undefined(originX.targetOriginX, arg1, str), originY: _undefined(originX.targetOriginY, arg1, str), width: _undefined(originX.targetWidth, arg1, str), height: _undefined(originX.targetHeight, arg1, str) };
  return obj;
}
let items1 = [tmp16];
layoutTransitionFunction.__closure = items1;
layoutTransitionFunction.__workletHash = 8511050440717;
layoutTransitionFunction.__initData = tmp15;
let closure_54 = { code: "(function VoicePanelCardTsx15(){let[id,workletPipStateId,mode,workletVoicePanelModesPip]=this.__closure;if(id===workletPipStateId&&mode.get()===workletVoicePanelModesPip){return true;}return false;})" };
let closure_55 = { code: "(function VoicePanelCardTsx16(){let[focused,id,mode,workletVoicePanelModesPip,scrollPosition]=this.__closure;var _focused$get;return((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)===id||mode.get()===workletVoicePanelModesPip?scrollPosition.get():0;})" };
let closure_56 = { code: "(function VoicePanelCardTsx17(){let[connected,EDGE_GUTTER,safeArea,windowDimensions,contentDimensions,wrapperDimensions]=this.__closure;return connected.get()?Math.max(EDGE_GUTTER,safeArea.get().left,(windowDimensions.get().width-contentDimensions.get().width)/2):wrapperDimensions.get().drawerWidth/2;})" };
let closure_57 = { code: "(function VoicePanelCardTsx18(finished){let[sharedVisible,sharedTransitionState,workletTransitionStatesYeeted,scheduleOnRN,cleanUp]=this.__closure;if(finished&&sharedVisible.get()===0&&sharedTransitionState.get()===workletTransitionStatesYeeted){scheduleOnRN(cleanUp);}})" };
let closure_58 = { code: "(function VoicePanelCardTsx19(){let[coords,focused,id,isPIP,workletPipStateScale,workletPipStateWidth,workletPipStateHeight,getScaledPIPContainerHeight,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,getClampedPIPPosition,wrapperDimensions,windowDimensions,safeArea,pipAvoidanceSpecs,derivedScrollValue,xOffset,calculateContentCenterOffset,contentDimensions,sharedTransitionState,workletTransitionStatesYeeted,zIndexOverride,computeCardBorderRadius,mode,isSelf,defaultBorderRadius,sharedVisible,isRTCConnected,CONNECTING_OPACITY,wrapperOffset,withDelay,withTiming,ZINDEX_TIMING,OPACITY_TIMING,isScrollVisible,_worklet_13179666060711_init_data,scheduleOnRN,cleanUp,holdPosition,withSpring,layoutPhysics,CARD_SCALE_PHYSICS,SCALE_PHYSICS]=this.__closure;var _focused$get,_focused$get2,_focused$get3,_focused$get4;let{zIndex:zIndex,width:width,height:height,x:x,y:y}=coords.get();const isFocused=((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)===id;if(isPIP){const pipScale=workletPipStateScale.get();width=workletPipStateWidth*pipScale;height=workletPipStateHeight*pipScale;const pipHeight=getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,scale:pipScale});const pipPosition=getClampedPIPPosition({pipX:wrapperDimensions.get().pipX,pipY:wrapperDimensions.get().pipY,width:width,height:pipHeight,windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top});x=pipPosition.x;y=derivedScrollValue.get()+pipPosition.y;}else if(focused.get()!=null){if(isFocused){zIndex=1;width=windowDimensions.get().width;height=windowDimensions.get().height;x=0;y=derivedScrollValue.get();}else{zIndex=0;}}else{x+=xOffset.get();y+=calculateContentCenterOffset({contentHeight:contentDimensions.get().height,windowHeight:windowDimensions.get().height,safeArea:safeArea.get()});if(sharedTransitionState.get()===workletTransitionStatesYeeted){y+=height/4;}}if(zIndexOverride.get()){zIndex=9001;}const borderRadius=computeCardBorderRadius({id:id,mode:mode.get(),focused:(_focused$get2=focused.get())===null||_focused$get2===void 0?void 0:_focused$get2.id,isSelf:isSelf,defaultBorderRadius:defaultBorderRadius});const opacity=sharedVisible.get()===0&&((_focused$get3=focused.get())===null||_focused$get3===void 0?void 0:_focused$get3.id)!==id?0:!isFocused&&!isRTCConnected?CONNECTING_OPACITY:1;const gestureActive=wrapperOffset.get().gestureActive;const scaleTarget=sharedVisible.get()===1||((_focused$get4=focused.get())===null||_focused$get4===void 0?void 0:_focused$get4.id)===id?1:0.8;return{zIndex:withDelay(zIndexOverride.get()?0:100,withTiming(zIndex,ZINDEX_TIMING)),opacity:withTiming(opacity,OPACITY_TIMING,isScrollVisible.get()?'animate-always':'animate-never',function VoicePanelCardTsx18Factory([_worklet_13179666060711_init_data,sharedVisible,sharedTransitionState,workletTransitionStatesYeeted,scheduleOnRN,cleanUp]){const VoicePanelCardTsx18=function(finished){if(finished&&sharedVisible.get()===0&&sharedTransitionState.get()===workletTransitionStatesYeeted){scheduleOnRN(cleanUp);}};VoicePanelCardTsx18.__closure=[sharedVisible,sharedTransitionState,workletTransitionStatesYeeted,scheduleOnRN,cleanUp];VoicePanelCardTsx18.__workletHash=13179666060711;VoicePanelCardTsx18.__initData=_worklet_13179666060711_init_data;return VoicePanelCardTsx18;}([_worklet_13179666060711_init_data,sharedVisible,sharedTransitionState,workletTransitionStatesYeeted,scheduleOnRN,cleanUp])),width:width,height:height,transform:[{translateX:gestureActive||holdPosition?x:withSpring(x,layoutPhysics,'respect-motion-settings')},{translateY:gestureActive||holdPosition?y:withSpring(y,layoutPhysics,'respect-motion-settings')},{scale:withSpring(scaleTarget,CARD_SCALE_PHYSICS)}],borderRadius:withSpring(borderRadius,SCALE_PHYSICS)};})" };
let closure_59 = { code: "(function VoicePanelCardTsx20(finished){let[scheduleOnRN,reportPIPArrival]=this.__closure;if(finished===true){scheduleOnRN(reportPIPArrival);}})" };
let closure_60 = { code: "(function VoicePanelCardTsx21(values){let[isPIP,pipCardSize,holdPosition,thawing,withSpring,layoutPhysics,wrapperOffset]=this.__closure;const initialValues={originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight};if(isPIP){pipCardSize.set({width:values.targetWidth,height:values.targetHeight});}const motion=holdPosition||thawing.get()?'animate-never':'respect-motion-settings';return{animations:{originX:withSpring(values.targetOriginX,layoutPhysics,motion),originY:withSpring(values.targetOriginY,layoutPhysics,motion),width:withSpring(values.targetWidth,layoutPhysics,motion),height:withSpring(values.targetHeight,layoutPhysics,motion)},initialValues:initialValues,callback:function(){const _wrapperOffset=wrapperOffset.get();if(!_wrapperOffset.gestureActive&&_wrapperOffset.y!==0){wrapperOffset.set({gestureActive:false,x:0,y:0});}}};})" };
let closure_62 = { code: "(function VoicePanelCardTsx22(){let[EDGE_GUTTER,coords,scrollPosition,windowDimensions]=this.__closure;const yPos=EDGE_GUTTER+coords.get().y;return yPos>scrollPosition.get()-coords.get().height&&yPos<scrollPosition.get()+windowDimensions.get().height;})" };
let closure_63 = { code: "(function VoicePanelCardTsx23(values,disableAnimation=false){let[layoutTransitionFunction,physics,holdPosition,thawing]=this.__closure;return layoutTransitionFunction(values,physics,disableAnimation||holdPosition||thawing.get());})" };
const memoResult = react.memo(function VoicePanelCard(cleanUp) {
  let DEFAULT;
  let VideoSpinnerContext;
  let channelId;
  let connected;
  let guildId;
  let isCall;
  let isDockEnabled;
  let item;
  let items7;
  let layoutManager;
  let mountedCards;
  let num;
  let scrollPosition;
  let streamId;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp40;
  let tmp41;
  let transitionState;
  let user;
  let userAvatarDecoration;
  let userNick;
  let windowDimensions;
  ({ item, transitionState } = cleanUp);
  let id2;
  let sharedValue2;
  const id = item.id;
  obj = react;
  let tmp = sharedValue2;
  let tmp2 = dependencyMap;
  cleanUp = cleanUp.cleanUp;
  const context = react.useContext(sharedValue2(11799));
  ({ channelId, guildId, isCall, isDockEnabled, mountedCards } = context);
  const thawing = context.pipHandoff.cardThaw.thawing;
  const tmp4 = id2;
  ({ layoutManager, scrollPosition, windowDimensions } = context);
  const obj2 = id2(1661);
  const sharedValue = obj2.useSharedValue(0);
  const tmp6 = sharedValue2(20391)(id, channelId, guildId);
  let tmp7 = tmp6;
  const obj3 = id2(20391);
  if (!obj3.isStableParticipantWithUser(tmp6)) {
    tmp7 = closure_52;
  }
  isSelf = tmp7.isSelf;
  id2 = tmp7.user.id;
  const items = [RTCConnectionStore];
  const tmp4Result = tmp4(504);
  const stateFromStores = tmp4Result.useStateFromStores(items, () => connected.isConnected());
  const tmp4Result8 = tmp4(20391);
  const tmp9 = tmp4Result8.isStableUserParticipant(tmp6) && tmp6.ringing;
  let str = "";
  if (null != tmp6) {
    str = "";
    if ("user" in tmp6) {
      str = tmp6.user.id;
    }
  }
  let type1;
  const tmpResult = tmp(14437);
  if (tmp6 != null) {
    type1 = tmp6.type;
  }
  if (type1 === ParticipantTypes.STREAM) {
    DEFAULT = tmp4(5552).MediaEngineContextTypes.STREAM;
  } else {
    DEFAULT = tmp4(5552).MediaEngineContextTypes.DEFAULT;
  }
  const tmpResultResult = tmpResult(DEFAULT, str);
  const tmp14 = tmp(20419)(str);
  const useSharedValue = tmp4(1661).useSharedValue;
  tmp4(1661);
  if (transitionState === tmp4(5360).TransitionStates.MOUNTED) {
    num = 1;
  } else {
    num = 0;
  }
  const sharedValue1 = useSharedValue(num);
  let tmp18 = null != id2;
  const useSharedValue2 = tmp4(1661).useSharedValue;
  tmp4(1661);
  if (tmp18) {
    let isSpeakingResult = SpeakingStore.isSpeaking(id2) || SoundboardStore.isUserPlayingSounds(id2);
    tmp18 = isSpeakingResult;
  }
  sharedValue2 = useSharedValue2(tmp18);
  const items1 = [id2, sharedValue2];
  const layoutEffect = obj.useLayoutEffect(() => {
    function handleChange() {
      let tmp3 = null != handleChange;
      if (tmp3) {
        tmp3 = SpeakingStore.isSpeaking(tmp2) || defaultBorderRadius.isUserPlayingSounds(tmp2);
        const isSpeakingResult = SpeakingStore.isSpeaking(tmp2) || defaultBorderRadius.isUserPlayingSounds(tmp2);
      }
      const result = set(tmp3);
    }
    const tmp2 = handleChange;
    let tmp3 = null != handleChange;
    set = sharedValue2.set;
    if (tmp3) {
      let isSpeakingResult = SpeakingStore.isSpeaking(tmp2);
      if (!isSpeakingResult) {
        isSpeakingResult = defaultBorderRadius.isUserPlayingSounds(tmp2);
      }
      tmp3 = isSpeakingResult;
    }
    let result = set(tmp3);
    let result1 = SpeakingStore.addReactChangeListener(handleChange);
    const result2 = defaultBorderRadius.addReactChangeListener(handleChange);
    return () => {
      const result = SpeakingStore.removeReactChangeListener(handleChange);
      const result1 = SoundboardStore.removeReactChangeListener(handleChange);
    };
  }, items1);
  const tmp4Result11 = tmp4(11802);
  const cardLayoutCoordsSubscription = tmp4Result11.useCardLayoutCoordsSubscription(id, layoutManager);
  const items2 = [closure_62, EDGE_GUTTER, cardLayoutCoordsSubscription, scrollPosition, windowDimensions];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp25, tmp26, tmp27, tmp28, tmp29] = items2;
  const tmp4Result12 = tmp4(1661);
  class VoicePanelCardTsx22 {
    constructor() {
      const sum = c0 + _undefined.get().y;
      const value = _undefined2.get();
      let tmp3 = sum > value - _undefined.get().height;
      obj = _undefined2;
      if (tmp3) {
        const value2 = obj.get();
        tmp3 = sum < value2 + _undefined3.get().height;
      }
      return tmp3;
    }
  }
  const items3 = [tmp26, tmp27, tmp28, tmp29];
  VoicePanelCardTsx22.__closure = items3;
  VoicePanelCardTsx22.__workletHash = 8849523770324;
  VoicePanelCardTsx22.__initData = tmp25;
  const derivedValue = tmp4Result12.useDerivedValue(VoicePanelCardTsx22);
  if (isDockEnabled) {
    isDockEnabled = !stateFromStores;
  }
  const memo = obj.useMemo(() => {
    obj = { mass: closure_1_15.mass, damping: sharedValue2(dependencyMap[62])(closure_1_15.damping - 2, closure_1_15.damping + 2), stiffness: sharedValue2(dependencyMap[62])(closure_1_15.stiffness - 20, closure_1_15.stiffness + 20) };
    return obj;
  }, []);
  const items4 = [closure_63, layoutTransitionFunction, memo, isDockEnabled, thawing];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp32, tmp33, tmp34, tmp35, tmp36] = items4;
  class VoicePanelCardTsx23 {
    constructor(arg0) {
      let flag = arg1;
      if (arg1 === undefined) {
        flag = false;
      }
      const tmp = c0;
      const tmp2 = c1;
      if (!flag) {
        flag = c2;
      }
      if (!flag) {
        flag = _undefined.get();
      }
      return tmp(arg0, tmp2, flag);
    }
  }
  const items5 = [tmp33, tmp34, tmp35, tmp36];
  VoicePanelCardTsx23.__closure = items5;
  VoicePanelCardTsx23.__workletHash = 5615584998884;
  VoicePanelCardTsx23.__initData = tmp32;
  const items6 = [isDockEnabled, memo, thawing];
  const callback = obj.useCallback(VoicePanelCardTsx23, items6);
  if (item.type === closure_17.CTA) {
    const id3 = item.id;
    if (closure_13.NO_VIDEO_PARTICIPANTS === id3) {
      tmp40 = isSelf(tmp(20421), {});
      tmp41 = isSelf;
    } else if (closure_13.CALLER_DISCONNECTED === id3) {
      tmp40 = isSelf(tmp(20422), {});
      tmp41 = isSelf;
    } else if (closure_13.NO_STAGE_SPEAKERS === id3) {
      tmp40 = isSelf(tmp(20423), {});
      tmp41 = isSelf;
    }
    const obj4 = { cleanUp, coords: cardLayoutCoordsSubscription, id, isRTCConnected: stateFromStores, isScrollVisible: derivedValue, layoutPhysics: memo, transitionState, sharedVisible: sharedValue1, longPressProgress: sharedValue, children: items7 };
    items7 = [tmp40, , ];
    let tmp41Result = null != tmp6;
    const tmp55 = closure_26;
    const tmp56 = AnimatedWrapper;
    if (tmp41Result) {
      const obj5 = { isRinging: tmp9, participant: tmp6, label: userNick, layout: callback };
      userNick = undefined;
      const tmpResult3 = tmp(20435);
      const tmp4Result13 = tmp4(20391);
      if (tmp4Result13.isStableParticipantWithUser(tmp6)) {
        userNick = tmp6.userNick;
      }
      tmp41Result = tmp41(tmpResult3, obj5);
    }
    items7[1] = tmp41Result;
    const tmp4Result14 = tmp4(20391);
    let result = tmp4Result14.isStableParticipantWithUser(tmp6);
    if (result) {
      const obj6 = { speakingOrPlayingSoundboard: sharedValue2, id, userId: tmp6.user.id, isSelf, layout: callback };
      result = tmp41(closure_47, obj6);
    }
    items7[2] = result;
    return tmp55(tmp56, obj4);
  } else if (null != tmp6) {
    const type = item.type;
    const type2 = tmp6.type;
    if (ParticipantTypes.USER === type2) {
      let tmp43;
      ({ streamId, user } = tmp6);
      if (tmp6.hasVideo) {
        if (stateFromStores) {
          let tmp43Result;
          if (tmp6.canRenderVideo) {
            let tmp46;
            if (null != tmpResultResult) {
              let tmp46Result;
              if (null == tmp14) {
                const obj7 = { avError: tmpResultResult, userId: user.id, style: StyleSheet.absoluteFill };
                tmp46Result = isSelf(tmp(20424), obj7);
                tmp46 = isSelf;
              }
              tmp43 = tmp46;
              tmp43Result = tmp46Result;
            }
            tmp46 = isSelf;
            const obj9 = { id: tmp42, userId: user.id, streamId, isScrollVisible: derivedValue, videoSpinnerContext: isSelf ? VideoSpinnerContext.SELF_VIDEO : VideoSpinnerContext.REMOTE_VIDEO, sharedCoords: cardLayoutCoordsSubscription, isCamera: true, focusOnReady: isCall, layout: callback };
            const tmpResult4 = tmp(20411);
            if (streamId == null) {
              streamId = null;
            }
            VideoSpinnerContext = tmp4(14446).VideoSpinnerContext;
            if (isCall) {
              isCall = !isSelf;
            }
            tmp46Result = tmp46(tmpResult4, obj9);
          }
          tmp41 = tmp43;
          tmp40 = tmp43Result;
        }
      }
      tmp43 = isSelf;
      let flag = false;
      const obj10 = { isRinging: tmp9, avatarURI: user.getAvatarURL(guildId, 80, false), avatarDecoration: userAvatarDecoration, layout: callback, layoutPhysics: memo, userId: user.id, guildId, channelId };
      userAvatarDecoration = tmp6.userAvatarDecoration;
      tmp43Result = tmp43(closure_42, obj10);
    } else if (ParticipantTypes.STREAM === type2) {
      const obj11 = { userId: tmp6.user.id, id: null, streamGuildId: null, streamId: null, userNick: null, isSelf, sharedCoords: cardLayoutCoordsSubscription, isScrollVisible: derivedValue, layout: callback, longPressProgress: sharedValue };
      ({ id: obj8.id, streamGuildId: obj8.streamGuildId, streamId: obj8.streamId, userNick: obj8.userNick } = tmp6);
      tmp40 = isSelf(closure_37, obj11);
      tmp41 = isSelf;
    } else if (ParticipantTypes.ACTIVITY === type2) {
      const obj12 = { sharedVisible: sharedValue1, applicationId: tmp6.applicationId, layout: callback };
      tmp40 = isSelf(tmp(20425), obj12, tmp6.id);
      tmp41 = isSelf;
    }
  }
  tmp40 = isSelf(closure_42, { isRinging: tmp9, avatarURI: "Array", avatarDecoration: "AnalyticEvents", layout: callback, layoutPhysics: memo, channelId });
  tmp41 = isSelf;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/card/VoicePanelCard.tsx");

export default memoResult;
