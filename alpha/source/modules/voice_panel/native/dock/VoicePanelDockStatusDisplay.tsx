// Module ID: 19246
// Function ID: 19247
// Name: VoicePanelDockStatusDisplay
// Dependencies: [32, 19, 17, 8204, 5250, 5590, 19247, 12141, 21, 5925, 5398, 575, 1662, 1114, 3619, 19248, 5951, 5936, 5431, 1715, 19251, 19273, 12116, 504, 2]

// Module 19246 (VoicePanelDockStatusDisplay)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import Text_Text from "Text/Text" /* 5925 */;
import spring_spring from "spring/spring" /* 5936 */;
import timing_timing from "timing/timing" /* 5951 */;
import VoicePanelDockStatusViews from "VoicePanelDockStatusViews" /* 19248 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import CallStore from "CallStore" /* 8204 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import VoiceStateStore from "VoiceStateStore" /* 5590 */;
import VoicePanelDockStatusStore from "VoicePanelDockStatusStore" /* 19247 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 12141 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, map, set, set2, set3;

let DOCK_GAP;
let DOCK_TILE_RADIUS;
let DOCK_TILE_SIZE;
let Easing;
let StyleSheet;
let c10;
let c9;
let closure_12;
let hasOwnProperty;
let map1;
let obj2;
let obj3;
let obj4;
let unpackModuleId;
class TransferStatusText {
  constructor(status) {
    let items;
    let obj3;
    let tmp11;
    let tmp12;
    let tmp5Result;
    status = status.status;
    let announcement;
    const tmp = closure_17();
    const tmp2 = authStore2;
    if (status.moment) {
      announcement = status.announcement;
    }
    const moment = status.moment;
    const obj = { accessible: true, accessibilityLabel: announcement, children: items };
    const tmp8 = VoicePanelDockStatusViews;
    if (moment) {
      tmp5Result = tmp5(tmp8.DockYouTitle, {});
      tmp11 = tmp6;
      tmp12 = tmp5;
    } else {
      tmp5Result = tmp5(tmp8.DockChannelTitle, {});
      tmp11 = tmp6;
      tmp12 = tmp5;
    }
    items = [tmp5Result, ];
    const obj2 = { style: tmp.transferSubtext, children: tmp12(tmp11(5925).Text, obj3) };
    obj3 = { variant: "body-xs/medium", color: "text-voice-connected", lineClamp: 1, children: status.text };
    items[1] = tmp12(hasOwnProperty, obj2);
    return tmp2(hasOwnProperty, obj);
  }
}
function StatusText(status) {
  let Text;
  let closure_0;
  let items7;
  let items8;
  let obj6;
  let ringing;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp62Result;
  let tmp65;
  status = status.status;
  _require = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  const kind = status.kind;
  let stringResult = null;
  const tmp = closure_17();
  if ("transfer" !== kind) {
    stringResult = null;
    if ("channel" !== kind) {
      stringResult = null;
      if ("speaker" !== kind) {
        if ("self-joined" === kind) {
          const intl4 = require("intl").intl;
          stringResult = intl4.string(sharedValue(sharedValue1[14]).ITAyPA);
        } else if ("joined" === kind) {
          const intl3 = require("intl").intl;
          stringResult = intl3.string(sharedValue(sharedValue1[14]).f9Cdb5);
        } else if ("left" === kind) {
          const intl2 = require("intl").intl;
          stringResult = intl2.string(sharedValue(sharedValue1[14]).aZoM2c);
        } else if ("streaming" === kind) {
          const intl = require("intl").intl;
          stringResult = intl.string(sharedValue(sharedValue1[14]).syN59i);
        }
      }
    }
  }
  _require = tmp15;
  let obj = react;
  const tmp16 = sharedValue2(react.useState(status.kind), 2);
  let kind2 = tmp16[0];
  let tmp18 = tmp15;
  const tmp17 = tmp16[1];
  if (null != stringResult) {
    tmp18 = status.kind !== kind2;
  }
  if (tmp18) {
    tmp17(status.kind);
  }
  if (null != stringResult) {
    kind2 = status.kind;
  }
  let stringResult1 = null;
  if ("transfer" !== kind2) {
    stringResult1 = null;
    if ("channel" !== kind2) {
      stringResult1 = null;
      if ("speaker" !== kind2) {
        if ("self-joined" === kind2) {
          const intl8 = require("intl").intl;
          stringResult1 = intl8.string(sharedValue(sharedValue1[14]).ITAyPA);
        } else if ("joined" === kind2) {
          const intl7 = require("intl").intl;
          stringResult1 = intl7.string(sharedValue(sharedValue1[14]).f9Cdb5);
        } else if ("left" === kind2) {
          const intl6 = require("intl").intl;
          stringResult1 = intl6.string(sharedValue(sharedValue1[14]).aZoM2c);
        } else if ("streaming" === kind2) {
          const intl5 = require("intl").intl;
          stringResult1 = intl5.string(sharedValue(sharedValue1[14]).syN59i);
        }
      }
    }
  }
  let num = 0;
  const useSharedValue = require("module_1662").useSharedValue;
  require("module_1662");
  if (null != stringResult) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  let items = [sharedValue, null != stringResult];
  const effect = obj.useEffect(() => {
    let withDelayResult;
    set = sharedValue.set;
    if (closure_0) {
      const withDelay = _mod1662.withDelay;
      _mod1662;
      const obj2 = timing_timing;
      withDelayResult = withDelay(70, obj2.withTiming(1, { duration: 175 }));
    } else {
      const tmp2Result2 = spring_spring;
      withDelayResult = tmp2Result2.withSpring(0, spring);
    }
    const result = set(withDelayResult);
  }, items);
  const tmp33Result = require("module_1662");
  sharedValue1 = tmp33Result.useSharedValue(lineHeight);
  const tmp33Result4 = require("module_1662");
  sharedValue2 = tmp33Result4.useSharedValue(lineHeight);
  const items1 = [sharedValue1];
  const items2 = [sharedValue2];
  const callback = obj.useCallback((nativeEvent) => sharedValue1.set(nativeEvent.nativeEvent.layout.height), items1);
  const callback1 = obj.useCallback((nativeEvent) => sharedValue2.set(nativeEvent.nativeEvent.layout.height), items2);
  const items3 = [closure_20, 1, sharedValue1, lineHeight, sharedValue, sharedValue2];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp43, tmp44, tmp45, tmp46, tmp47, tmp48] = items3;
  const tmp33Result5 = require("module_1662");
  const tmp38 = lineHeight;
  class VoicePanelDockStatusDisplayTsx1 {
    constructor() {
      let items;
      let result;
      let tmp2;
      const obj = { transform: items };
      const obj2 = { translateY: tmp2 * (_undefined3.get() + result) / 2 };
      result = c0 * _undefined.get() / c2;
      items = [obj2];
      tmp2 = -_undefined2.get();
      return obj;
    }
  }
  const items4 = [tmp44, tmp45, tmp46, tmp47, tmp48];
  VoicePanelDockStatusDisplayTsx1.__closure = items4;
  VoicePanelDockStatusDisplayTsx1.__workletHash = 4330268106479;
  VoicePanelDockStatusDisplayTsx1.__initData = tmp43;
  const animatedStyle = tmp33Result5.useAnimatedStyle(VoicePanelDockStatusDisplayTsx1);
  const items5 = [closure_21, sharedValue1, 1, tmp38, , , , ];
  const useAnimatedStyle = require("module_1662").useAnimatedStyle;
  require("module_1662");
  items5[4] = require("module_1662").interpolate;
  items5[5] = sharedValue;
  items5[6] = 0.5;
  items5[7] = require("module_1662").Extrapolation;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  let c5;
  let c6;
  [tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58] = items5;
  class VoicePanelDockStatusDisplayTsx2 {
    constructor() {
      let items;
      const obj = { top: _undefined.get() * (1 + c1 / c2), opacity: _undefined2(_undefined3.get(), items, [0, 1], _undefined4.CLAMP) };
      items = [c5, 1];
      return obj;
    }
  }
  const items6 = [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58];
  VoicePanelDockStatusDisplayTsx2.__closure = items6;
  VoicePanelDockStatusDisplayTsx2.__workletHash = 5280168993712;
  VoicePanelDockStatusDisplayTsx2.__initData = tmp51;
  const animatedStyle1 = useAnimatedStyle(VoicePanelDockStatusDisplayTsx2);
  let obj2 = { style: animatedStyle, children: items7 };
  const obj3 = { onLayout: callback, children: tmp62Result };
  const View = sharedValue(tmp34[12]).View;
  const tmp60 = closure_12;
  const tmp61 = sharedValue;
  const tmp63 = closure_5;
  if ("self-joined" === status.kind) {
    tmp62Result = tmp62(tmp33(tmp34[15]).DockYouTitle, {});
  } else if (null != status.userId) {
    const obj4 = { userId: status.userId, dimmed: tmp65, ringing };
    tmp65 = "left" === status.kind;
    const DockUserTitle = tmp33(tmp34[15]).DockUserTitle;
    if (!tmp65) {
      const dm = status.dm;
      let alone;
      if (dm != null) {
        alone = dm.alone;
      }
      tmp65 = true === alone;
    }
    const dm2 = status.dm;
    ringing = undefined;
    if (dm2 != null) {
      ringing = dm2.ringing;
    }
    tmp62Result = tmp62(DockUserTitle, obj4);
  } else {
    tmp62Result = tmp62(tmp33(tmp34[15]).DockChannelTitle, {});
  }
  items7 = [closure_11(tmp63, obj3), ];
  let tmp62Result2 = null != stringResult1;
  if (tmp62Result2) {
    const obj5 = { style: items8, onLayout: callback1, children: closure_11(Text, obj6) };
    items8 = [tmp.subtext, animatedStyle1];
    const View2 = tmp61(tmp34[12]).View;
    let str4 = "text-voice-connected";
    Text = tmp33(tmp34[9]).Text;
    if ("left" === kind2) {
      str4 = "text-muted";
    }
    obj6 = { variant: "body-xs/medium", color: str4, lineClamp: 1, children: stringResult1 };
    tmp62Result2 = tmp62(View2, obj5);
  }
  items7[1] = tmp62Result2;
  return tmp60(View, obj2);
}
function StatusLayer(exit) {
  let enter;
  let items6;
  let items7;
  let items8;
  let status;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp45Result2;
  let tmp45Result3;
  let tmp48;
  ({ status, enter } = exit);
  exit = exit.exit;
  const state = exit.state;
  const cleanUp = exit.cleanUp;
  const onExited = exit.onExited;
  let str;
  let sharedValue;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let sharedValue5;
  let sharedValue6;
  let sharedValue7;
  let closure_13;
  const tmp = closure_17();
  if (null != status.transfer) {
    let str2 = "held";
    if (status.transfer.moment) {
      str2 = status.transfer.text;
    }
    const tmp2 = globalThis;
    const _HermesInternal = HermesInternal;
    str = "transfer:" + str2;
  } else {
    str = status.userId;
    if (str == null) {
      str = "channel";
    }
  }
  let tmp3 = "self-joined" === status.kind;
  if (!tmp3) {
    const transfer = status.transfer;
    let moment;
    if (transfer != null) {
      moment = transfer.moment;
    }
    tmp3 = true === moment;
  }
  let tmp5 = enter;
  let tmp7 = enter(state[12]);
  let num;
  const useSharedValue = tmp7.useSharedValue;
  if (enter != null) {
    num = enter.x;
  }
  if (num == null) {
    num = 0;
  }
  sharedValue = useSharedValue(num);
  let num2;
  const useSharedValue2 = tmp5(tmp6[12]).useSharedValue;
  tmp5(state[12]);
  if (enter != null) {
    num2 = enter.x;
  }
  if (num2 == null) {
    num2 = 0;
  }
  sharedValue2 = useSharedValue2(num2);
  let num3;
  const useSharedValue3 = tmp5(tmp6[12]).useSharedValue;
  tmp5(state[12]);
  if (enter != null) {
    num3 = enter.y;
  }
  if (num3 == null) {
    num3 = 0;
  }
  sharedValue3 = useSharedValue3(num3);
  let num4;
  const useSharedValue4 = tmp5(tmp6[12]).useSharedValue;
  tmp5(state[12]);
  if (enter != null) {
    num4 = enter.y;
  }
  if (num4 == null) {
    num4 = 0;
  }
  sharedValue4 = useSharedValue4(num4);
  let num5 = 1;
  let num6 = 1;
  const useSharedValue5 = tmp5(tmp6[12]).useSharedValue;
  tmp5(state[12]);
  if (null != enter) {
    num6 = 0;
  }
  sharedValue5 = useSharedValue5(num6);
  const useSharedValue6 = tmp5(tmp6[12]).useSharedValue;
  tmp5(state[12]);
  if (null != enter) {
    num5 = 0;
  }
  sharedValue6 = useSharedValue6(num5);
  let tmp20 = enter;
  const useSharedValue7 = tmp5(tmp6[12]).useSharedValue;
  tmp5(state[12]);
  if (enter == null) {
    tmp20 = point;
  }
  sharedValue7 = useSharedValue7(tmp20.fadeStartProgress);
  const tmp22 = cleanUp(onExited.useState(null == enter), 2);
  closure_13 = tmp22[1];
  let items = [cleanUp, enter, exit, sharedValue5, sharedValue, sharedValue3, sharedValue7, onExited, state, str, sharedValue6, sharedValue2, sharedValue4];
  const first = tmp22[0];
  const effect = onExited.useEffect(() => {
    let closure_0;
    let point2;
    let tmp31;
    let tmp32;
    let tmp33;
    let tmp4;
    const tmp3 = closure_2 === enter(state[18]).TransitionStates.YEETED;
    if (tmp3) {
      tmp4 = point2;
    } else {
      tmp4 = enter;
      if (enter == null) {
        tmp4 = closure_1_18;
      }
    }
    enter = tmp4;
    if (tmp3) {
      const point1 = { x: null, y: null, fade: 0 };
      ({ x: obj2.x, y: obj2.y } = point2);
      point2 = point1;
    } else {
      point2 = { x: 0, y: 0, fade: 1 };
    }
    const tmp7 = sharedValue;
    point = enter;
    let num;
    const value = sharedValue.get();
    if (enter != null) {
      num = point.x;
    }
    if (num == null) {
      num = 0;
    }
    let tmp9 = value === num;
    if (tmp9) {
      let num2;
      const value2 = sharedValue3.get();
      if (point != null) {
        num2 = point.y;
      }
      if (num2 == null) {
        num2 = 0;
      }
      tmp9 = value2 === num2;
    }
    function animateView(sharedValue, sharedValue3, sharedValue5, faceLagMs, VoicePanelDockStatusDisplayTsx3) {
      let num = 0;
      if (closure_2) {
        num = closure_0.delayMs + faceLagMs;
      }
      let num2 = 0;
      if (closure_2) {
        num2 = num + closure_0.fadeDelayMs;
      }
      set = sharedValue.set;
      const withDelay = _mod1662.withDelay;
      _mod1662;
      const obj = spring_spring;
      const result = set(withDelay(num, obj.withSpring(point2.x, closure_0.spring)));
      set2 = sharedValue3.set;
      const withDelay2 = _mod1662.withDelay;
      _mod1662;
      const obj2 = spring_spring;
      set2(withDelay2(num, obj2.withSpring(point2.y, closure_0.spring)));
      set3 = sharedValue5.set;
      const withDelay3 = _mod1662.withDelay;
      _mod1662;
      const obj3 = timing_timing;
      set3(withDelay3(num2, obj3.withTiming(point2.fade, closure_3, "respect-motion-settings", VoicePanelDockStatusDisplayTsx3)));
    }
    closure_2 = tmp3 || tmp9;
    let closure_3 = { duration: tmp4.fadeMs, easing: tmp4.fadeEasing };
    let result = sharedValue7.set(tmp4.fadeStartProgress);
    if (tmp3) {
      const items = [
        closure_1_23,
        tmp(tmp2[19]).scheduleOnRN,
        function finishExit() {
            closure_3();
            onExited(str);
          }
      ];
      let c0;
      let c1;
      [tmp31, tmp32, tmp33] = items;
      class VoicePanelDockStatusDisplayTsx3 {
        constructor(arg0) {
          if (true === arg0) {
            _undefined(c1);
          }
        }
      }
      const items1 = [tmp32, tmp33];
      VoicePanelDockStatusDisplayTsx3.__closure = items1;
      VoicePanelDockStatusDisplayTsx3.__workletHash = 4840412944787;
      VoicePanelDockStatusDisplayTsx3.__initData = tmp31;
      const faceLagMs = tmp4.faceLagMs;
      let tmp37;
      if (tmp4.textLagMs < tmp4.faceLagMs) {
        tmp37 = VoicePanelDockStatusDisplayTsx3;
      }
      animateView(tmp7, sharedValue3, sharedValue5, faceLagMs, tmp37);
      const textLagMs = tmp4.textLagMs;
      let tmp47;
      if (tmp4.textLagMs >= tmp4.faceLagMs) {
        tmp47 = VoicePanelDockStatusDisplayTsx3;
      }
      animateView(sharedValue2, sharedValue4, sharedValue6, textLagMs, tmp47);
    } else {
      const items2 = [closure_1_24, tmp(tmp2[19]).scheduleOnRN, closure_13];
      c0 = undefined;
      c1 = undefined;
      class VoicePanelDockStatusDisplayTsx3 {
        constructor(arg0) {
          if (true === arg0) {
            _undefined(c1);
          }
        }
      }
      class VoicePanelDockStatusDisplayTsx4 {
        constructor(arg0) {
          if (true === arg0) {
            _undefined(c1, true);
          }
        }
      }
      const items3 = [tmp18, tmp19];
      VoicePanelDockStatusDisplayTsx4.__closure = items3;
      VoicePanelDockStatusDisplayTsx4.__workletHash = 16935496833998;
      VoicePanelDockStatusDisplayTsx4.__initData = tmp17;
      animateView(tmp7, sharedValue3, sharedValue5, tmp4.faceLagMs, VoicePanelDockStatusDisplayTsx4);
      animateView(sharedValue2, sharedValue4, sharedValue6, tmp4.textLagMs);
    }
  }, items);
  let items1 = [closure_25, , , , , , ];
  const useAnimatedStyle = tmp5(tmp6[12]).useAnimatedStyle;
  tmp5(state[12]);
  items1[1] = tmp5(state[12]).interpolate;
  items1[2] = sharedValue5;
  items1[3] = sharedValue7;
  items1[4] = tmp5(state[12]).Extrapolation;
  items1[5] = sharedValue;
  items1[6] = sharedValue3;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items1;
  class VoicePanelDockStatusDisplayTsx5 {
    constructor() {
      let items;
      let items1;
      let value;
      const obj = { opacity: _undefined(value, items, [0, 1], _undefined4.CLAMP), transform: items1 };
      value = _undefined2.get();
      items = [_undefined3.get(), 1];
      items1 = [{ translateX: _undefined5.get() }, ];
      ({ translateX: _undefined5.get() });
      items1[1] = { translateY: _undefined6.get() };
      ({ translateY: _undefined6.get() });
      return obj;
    }
  }
  let items2 = [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  VoicePanelDockStatusDisplayTsx5.__closure = items2;
  VoicePanelDockStatusDisplayTsx5.__workletHash = 7517298836265;
  VoicePanelDockStatusDisplayTsx5.__initData = tmp26;
  const animatedStyle = useAnimatedStyle(VoicePanelDockStatusDisplayTsx5);
  let items3 = [closure_26, , , , , , ];
  const useAnimatedStyle2 = tmp5(tmp6[12]).useAnimatedStyle;
  tmp5(state[12]);
  items3[1] = tmp5(state[12]).interpolate;
  items3[2] = sharedValue6;
  items3[3] = sharedValue7;
  items3[4] = tmp5(state[12]).Extrapolation;
  items3[5] = sharedValue2;
  items3[6] = sharedValue4;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41] = items3;
  class VoicePanelDockStatusDisplayTsx6 {
    constructor() {
      let items;
      let items1;
      let value;
      const obj = { opacity: _undefined(value, items, [0, 1], _undefined4.CLAMP), transform: items1 };
      value = _undefined2.get();
      items = [_undefined3.get(), 1];
      items1 = [{ translateX: _undefined5.get() }, ];
      ({ translateX: _undefined5.get() });
      items1[1] = { translateY: _undefined6.get() };
      ({ translateY: _undefined6.get() });
      return obj;
    }
  }
  const items4 = [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41];
  VoicePanelDockStatusDisplayTsx6.__closure = items4;
  VoicePanelDockStatusDisplayTsx6.__workletHash = 17078561971370;
  VoicePanelDockStatusDisplayTsx6.__initData = tmp35;
  let obj = { style: tmp.layer, pointerEvents: "none", children: items7 };
  const animatedStyle2 = useAnimatedStyle2(VoicePanelDockStatusDisplayTsx6);
  const items5 = [tmp.tile, , ];
  let selfMomentTile = tmp3;
  const View = exit(tmp6[12]).View;
  if (tmp3) {
    selfMomentTile = tmp.selfMomentTile;
  }
  let obj2 = { style: items5, children: tmp45Result2 };
  items5[1] = selfMomentTile;
  items5[2] = animatedStyle;
  if (tmp3) {
    let tmp45Result;
    const tmp49 = closure_13;
    if (null != status.transfer) {
      let obj3 = { glyph: status.transfer.glyph };
      tmp45Result = tmp45(tmp5(tmp6[20]).TransferMomentIcon, obj3);
    } else {
      const obj4 = { size: "xs", color: exit(state[11]).colors.ICON_VOICE_CONNECTED, accessible: false };
      const ArrowLargeRightIcon = tmp5(tmp6[21]).ArrowLargeRightIcon;
      tmp45Result = tmp45(ArrowLargeRightIcon, obj4);
    }
    const obj5 = { children: items6 };
    items6 = [tmp45Result, ];
    const obj6 = { style: tmp.selfMomentTileBorder, pointerEvents: "none" };
    items6[1] = sharedValue6(str, obj6);
    tmp45Result2 = tmp43(tmp49, obj5);
  } else if (null != status.userId) {
    const obj7 = { userId: status.userId, dimmed: tmp48, entered: first };
    tmp48 = "left" === status.kind;
    const DockFace = tmp5(tmp6[15]).DockFace;
    if (tmp48) {
      tmp48 = null == status.dm;
    }
    tmp45Result2 = tmp45(DockFace, obj7);
  } else {
    const obj8 = { streaming: status.streaming };
    tmp45Result2 = tmp45(tmp5(tmp6[15]).DockChannelIcon, obj8);
  }
  items7 = [tmp45(View, obj2), ];
  const obj9 = { style: items8, children: tmp45Result3 };
  items8 = [tmp.textSlot, animatedStyle2];
  const View2 = tmp46(tmp6[12]).View;
  if (null != status.transfer) {
    const obj10 = { status: status.transfer };
    tmp45Result3 = tmp45(TransferStatusText, obj10);
  } else {
    const obj11 = { status };
    tmp45Result3 = tmp45(StatusText, obj11);
  }
  items7[1] = sharedValue6(View2, obj9);
  return sharedValue7(str, obj);
}
function getStatusItemKey(status) {
  let str;
  status = status.status;
  if (null != status.transfer) {
    let str2 = "held";
    if (status.transfer.moment) {
      str2 = status.transfer.text;
    }
    const _HermesInternal = HermesInternal;
    str = "transfer:" + str2;
  } else {
    str = status.userId;
    if (str == null) {
      str = "channel";
    }
  }
  return str;
}
({ StyleSheet, View: hasOwnProperty } = react_native);
({ useDockHasStreamers: c9, useDockSubject: c10 } = VoicePanelDockStatusStore);
({ DOCK_TILE_RADIUS, DOCK_TILE_SIZE, DOCK_GAP } = VoicePanelDockConstants);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
const spring = { mass: 0.6, stiffness: 560, damping: 24 };
const lineHeight = Text_Text.TextStyleSheet["body-xs/medium"].lineHeight;
let createStyles = createStyles_mod;
let obj = { display: { flexGrow: 1, flexShrink: 1, height: DOCK_TILE_SIZE }, layer: obj2, tile: { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, alignItems: "center", justifyContent: "center" }, selfMomentTile: obj3, selfMomentTileBorder: obj4, textSlot: { flexGrow: 1, flexShrink: 1, alignSelf: "stretch", justifyContent: "center" }, subtext: { position: "absolute", left: 0, right: 0, justifyContent: "center" }, transferSubtext: { marginTop: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: DOCK_GAP };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { borderRadius: DOCK_TILE_RADIUS, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE };
obj4 = { borderRadius: DOCK_TILE_RADIUS, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
const authStore4 = createStyles(obj);
let point = { x: 0, y: 0, delayMs: 0, faceLagMs: 0, textLagMs: 0, fadeStartProgress: 0.5, fadeMs: 120, fadeDelayMs: 0, fadeEasing: Easing.inOut(_mod1662.Easing.quad), spring: { mass: 0.5, stiffness: 300, damping: 15 } };
Easing = _mod1662.Easing;
let closure_20 = { code: "(function VoicePanelDockStatusDisplayTsx1(){let[SUBTEXT_GAP,nameHeight,NAME_LINE_HEIGHT,progress,subtextHeight]=this.__closure;const gap=SUBTEXT_GAP*nameHeight.get()/NAME_LINE_HEIGHT;return{transform:[{translateY:-progress.get()*(subtextHeight.get()+gap)/2}]};})" };
let closure_21 = { code: "(function VoicePanelDockStatusDisplayTsx2(){let[nameHeight,SUBTEXT_GAP,NAME_LINE_HEIGHT,interpolate,progress,SUBTEXT_FADE_START,Extrapolation]=this.__closure;return{top:nameHeight.get()*(1+SUBTEXT_GAP/NAME_LINE_HEIGHT),opacity:interpolate(progress.get(),[SUBTEXT_FADE_START,1],[0,1],Extrapolation.CLAMP)};})" };
let closure_23 = { code: "(function VoicePanelDockStatusDisplayTsx3(finished){let[scheduleOnRN,finishExit]=this.__closure;if(finished===true){scheduleOnRN(finishExit);}})" };
let closure_24 = { code: "(function VoicePanelDockStatusDisplayTsx4(finished){let[scheduleOnRN,setFaceEntered]=this.__closure;if(finished===true){scheduleOnRN(setFaceEntered,true);}})" };
let closure_25 = { code: "(function VoicePanelDockStatusDisplayTsx5(){let[interpolate,faceFade,fadeStartProgress,Extrapolation,faceX,faceY]=this.__closure;return{opacity:interpolate(faceFade.get(),[fadeStartProgress.get(),1],[0,1],Extrapolation.CLAMP),transform:[{translateX:faceX.get()},{translateY:faceY.get()}]};})" };
let closure_26 = { code: "(function VoicePanelDockStatusDisplayTsx6(){let[interpolate,textFade,fadeStartProgress,Extrapolation,textX,textY]=this.__closure;return{opacity:interpolate(textFade.get(),[fadeStartProgress.get(),1],[0,1],Extrapolation.CLAMP),transform:[{translateX:textX.get()},{translateY:textY.get()}]};})" };
const memoResult = react.memo(function VoicePanelDockStatusDisplay() {
  let Easing;
  let arr7;
  let enter;
  let exit;
  let first;
  let first1;
  let num14;
  let obj15;
  let obj16;
  let obj18;
  let obj19;
  let obj23;
  let obj25;
  let obj6;
  let onExited;
  let stateFromStores;
  let tmp11;
  let tmp13;
  let tmp14;
  let tmp19;
  const f120025 = () => {
    let items;
    if ("channel" === obj6.kind) {
      items = [];
    } else {
      let str;
      if (null != obj6.transfer) {
        let str2 = "held";
        if (obj6.transfer.moment) {
          str2 = tmp.transfer.text;
        }
        const _HermesInternal = HermesInternal;
        str = "transfer:" + str2;
      } else {
        str = tmp.userId;
        if (str == null) {
          str = "channel";
        }
      }
      items = [str];
    }
    return items;
  };
  let obj = first1;
  let tmp2 = closure_17();
  const channelId = first1.useContext(stateFromStores(obj6[22])).channelId;
  const tmp4 = closure_10(channelId);
  const tmp5 = closure_9(channelId);
  const obj2 = channelId(obj6[20]);
  const callTransferStatus = obj2.useCallTransferStatus(channelId);
  let items = [ChannelStore];
  const items1 = [channelId];
  const obj3 = channelId(obj6[23]);
  stateFromStores = obj3.useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(channelId);
    let isDMResult;
    if (channel != null) {
      isDMResult = channel.isDM();
    }
    let recipientId = null;
    if (true === isDMResult) {
      recipientId = channel.getRecipientId();
    }
    return recipientId;
  }, items1);
  const items2 = [onExited];
  const items3 = [channelId, stateFromStores];
  const obj4 = channelId(obj6[23]);
  const stateFromStores1 = obj4.useStateFromStores(items2, () => {
    let tmp2 = null != stateFromStores;
    if (tmp2) {
      const call = CallStore.getCall(channelId);
      let hasItem;
      if (call != null) {
        const ringing = call.ringing;
        hasItem = ringing.includes(tmp);
      }
      tmp2 = true === hasItem;
    }
    return tmp2;
  }, items3);
  const items4 = [VoiceStateStore];
  const items5 = [channelId, stateFromStores];
  const obj5 = channelId(obj6[23]);
  const stateFromStores2 = obj5.useStateFromStores(items4, () => {
    const isInChannelResult = null != stateFromStores && VoiceStateStore.isInChannel(channelId, tmp);
    return isInChannelResult;
  }, items5);
  let str = "transfer";
  if (null == callTransferStatus) {
    let str2;
    if (tmp4 != null) {
      str2 = tmp4.kind;
    }
    if (str2 == null) {
      str2 = "channel";
    }
    str = str2;
  }
  obj6 = { kind: str, userId: tmp11, transfer: callTransferStatus, streaming: tmp5, dm: tmp13 };
  tmp11 = null;
  if (null == callTransferStatus) {
    let userId;
    if (tmp4 != null) {
      userId = tmp4.userId;
    }
    if (userId == null) {
      userId = stateFromStores;
    }
    tmp11 = userId;
  }
  tmp13 = null;
  if (null != stateFromStores) {
    const obj7 = { ringing: tmp14, alone: !stateFromStores1 && !stateFromStores2 };
    tmp13 = obj7;
    tmp14 = stateFromStores1 && !stateFromStores2;
  }
  const tmp15 = first(obj.useState(() => ({ status: obj6, enter: null })), 2);
  first = tmp15[0];
  [arr7, tmp19] = first(obj.useState(f120025), 2);
  first(obj.useState(f120025), 2);
  const tmp20 = first(obj.useState(() => {
    map = new Map();
    return map;
  }), 2);
  first1 = tmp20[0];
  let closure_5 = tmp22;
  onExited = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    closure_5((arg0) => {
      map = new Map(arg0);
      map.delete(closure_0);
      return map;
    });
  }, []);
  const status = first.status;
  let tmp24 = status.kind === obj6.kind && status.userId === obj6.userId;
  if (tmp24) {
    const transfer = status.transfer;
    let text;
    if (transfer != null) {
      text = transfer.text;
    }
    const transfer2 = obj6.transfer;
    let text1;
    if (transfer2 != null) {
      text1 = transfer2.text;
    }
    tmp24 = text === text1;
  }
  if (tmp24) {
    const transfer3 = status.transfer;
    let moment;
    if (transfer3 != null) {
      moment = transfer3.moment;
    }
    const transfer4 = obj6.transfer;
    let moment1;
    if (transfer4 != null) {
      moment1 = transfer4.moment;
    }
    tmp24 = moment === moment1;
  }
  if (tmp24) {
    const transfer5 = status.transfer;
    let glyph;
    if (transfer5 != null) {
      glyph = transfer5.glyph;
    }
    const transfer6 = obj6.transfer;
    let glyph1;
    if (transfer6 != null) {
      glyph1 = transfer6.glyph;
    }
    tmp24 = glyph === glyph1;
  }
  if (tmp24) {
    tmp24 = status.streaming === obj6.streaming;
  }
  if (tmp24) {
    const dm = status.dm;
    let ringing;
    if (dm != null) {
      ringing = dm.ringing;
    }
    const dm2 = obj6.dm;
    let ringing1;
    if (dm2 != null) {
      ringing1 = dm2.ringing;
    }
    tmp24 = ringing === ringing1;
  }
  if (tmp24) {
    const dm3 = status.dm;
    let alone;
    if (dm3 != null) {
      alone = dm3.alone;
    }
    const dm4 = obj6.dm;
    let alone1;
    if (dm4 != null) {
      alone1 = dm4.alone;
    }
    tmp24 = alone === alone1;
  }
  if (!tmp24) {
    let str3;
    let str6;
    const status2 = first.status;
    if (null != status2.transfer) {
      let str4 = "held";
      if (status2.transfer.moment) {
        str4 = status2.transfer.text;
      }
      let _HermesInternal = HermesInternal;
      str3 = "transfer:" + str4;
    } else {
      str3 = status2.userId;
      if (str3 == null) {
        str3 = "channel";
      }
    }
    if (null != obj6.transfer) {
      let str7 = "held";
      if (obj6.transfer.moment) {
        str7 = obj6.transfer.text;
      }
      const _HermesInternal2 = HermesInternal;
      str6 = "transfer:" + str7;
    } else {
      str6 = obj6.userId;
      if (str6 == null) {
        str6 = "channel";
      }
    }
    if (str3 === str6) {
      const obj8 = { status: obj6 };
      const merged = Object.assign(first);
      tmp15[1](obj8);
    } else {
      let obj12;
      const status5 = first.status;
      let tmp38 = "channel" === obj6.kind;
      if (!tmp38) {
        tmp38 = null != obj6.transfer && !obj6.transfer.moment;
      }
      if (tmp38) {
        obj12 = { recent: [], down: false };
        const obj9 = { recent: [], down: false };
      } else {
        let str20;
        if ("joined" !== obj6.kind) {
          if ("self-joined" !== obj6.kind) {
            const transfer8 = obj6.transfer;
            let moment2;
            if (transfer8 != null) {
              moment2 = transfer8.moment;
            }
            if (true !== moment2) {
              let str13;
              let num = -1;
              if ("channel" !== status5.kind) {
                let str10;
                const indexOf = arr7.indexOf;
                if (null != status5.transfer) {
                  let str11 = "held";
                  if (status5.transfer.moment) {
                    str11 = status5.transfer.text;
                  }
                  const _HermesInternal3 = HermesInternal;
                  str10 = "transfer:" + str11;
                } else {
                  str10 = status5.userId;
                  if (str10 == null) {
                    str10 = "channel";
                  }
                }
                num = indexOf(str10);
              }
              const indexOf2 = arr7.indexOf;
              if (null != obj6.transfer) {
                let str14 = "held";
                if (obj6.transfer.moment) {
                  str14 = obj6.transfer.text;
                }
                const _HermesInternal4 = HermesInternal;
                str13 = "transfer:" + str14;
              } else {
                str13 = obj6.userId;
                if (str13 == null) {
                  str13 = "channel";
                }
              }
              const indexOf2Result = indexOf2(str13);
              if (-1 === indexOf2Result) {
                let obj11;
                if ("left" === obj6.kind) {
                  obj11 = { recent: arr7, down: "channel" === status5.kind };
                  const obj10 = { recent: arr7, down: "channel" === status5.kind };
                } else {
                  let str17;
                  const items6 = [];
                  const arraySpreadResult = HermesBuiltin.arraySpread(items6, arr7, 0);
                  if (null != obj6.transfer) {
                    let str18 = "held";
                    if (obj6.transfer.moment) {
                      str18 = obj6.transfer.text;
                    }
                    const _HermesInternal5 = HermesInternal;
                    str17 = "transfer:" + str18;
                  } else {
                    str17 = obj6.userId;
                    if (str17 == null) {
                      str17 = "channel";
                    }
                  }
                  obj11 = { recent: items6, down: true };
                  items6[arraySpreadResult] = str17;
                }
                obj12 = obj11;
              } else {
                obj12 = { recent: arr7, down: indexOf2Result > num };
              }
            }
          }
        }
        const items7 = [];
        const arraySpreadResult2 = HermesBuiltin.arraySpread(items7, arr7.filter((item) => {
          let str;
          if (null != obj6.transfer) {
            let str2 = "held";
            if (obj6.transfer.moment) {
              str2 = tmp.transfer.text;
            }
            const _HermesInternal = HermesInternal;
            str = "transfer:" + str2;
          } else {
            str = tmp.userId;
            if (str == null) {
              str = "channel";
            }
          }
          return item !== str;
        }), 0);
        if (null != obj6.transfer) {
          let str21 = "held";
          if (obj6.transfer.moment) {
            str21 = obj6.transfer.text;
          }
          const _HermesInternal6 = HermesInternal;
          str20 = "transfer:" + str21;
        } else {
          str20 = obj6.userId;
          if (str20 == null) {
            str20 = "channel";
          }
        }
        const obj13 = { recent: items7, down: true };
        items7[arraySpreadResult2] = str20;
        obj12 = obj13;
      }
      const status3 = first.status;
      let num4 = -12;
      if (obj12.down) {
        num4 = 12;
      }
      if ("joined" !== obj6.kind) {
        if ("self-joined" !== obj6.kind) {
          let obj14;
          let str26;
          const transfer9 = obj6.transfer;
          let moment3;
          if (transfer9 != null) {
            moment3 = transfer9.moment;
          }
          if (true !== moment3) {
            if ("left" === status3.kind) {
              let tmp52 = "channel" === obj6.kind;
              if (!tmp52) {
                tmp52 = null != obj6.transfer && !obj6.transfer.moment;
              }
              obj14 = { enter: obj15, exit: obj16 };
              obj15 = { y: num4, delayMs: 400 };
              const merged1 = Object.assign(point);
              obj16 = { x: -24, textLagMs: 100, spring: { mass: 0.5, damping: 16, stiffness: 200 } };
              const merged2 = Object.assign(point);
            } else {
              const transfer7 = status3.transfer;
              let moment4;
              if (transfer7 != null) {
                moment4 = transfer7.moment;
              }
            }
            const obj17 = { enter: obj18, exit: obj19 };
            obj18 = { y: num4, textLagMs: 40, fadeStartProgress: 0, fadeMs: 89.99999999999999, fadeDelayMs: 110.00000000000001 };
            const merged3 = Object.assign(point);
            obj19 = { y: -num4, textLagMs: 40, fadeStartProgress: 0, fadeMs: 90, fadeEasing: Easing.out(channelId(obj6[12]).Easing.quad) };
            const merged4 = Object.assign(point);
            Easing = tmp6(tmp3[12]).Easing;
            obj14 = obj17;
          }
          ({ enter, exit } = obj14);
          tmp19(obj12.recent);
          const _Map = Map;
          const self = this;
          const self2 = this;
          map = new Map(first1);
          const status4 = first.status;
          set = map.set;
          if (null != status4.transfer) {
            let str27 = "held";
            if (status4.transfer.moment) {
              str27 = status4.transfer.text;
            }
            const _HermesInternal7 = HermesInternal;
            str26 = "transfer:" + str27;
          } else {
            str26 = status4.userId;
            if (str26 == null) {
              str26 = "channel";
            }
          }
          tmp20[1](set(str26, exit));
          const obj20 = { status: obj6, enter };
          tmp15[1](obj20);
        }
      }
      const obj21 = { x: -24, delayMs: num14, faceLagMs: 80, fadeStartProgress: 0.3333333333333333, spring };
      const merged5 = Object.assign(point);
      num14 = 100;
      if ("self-joined" === obj6.kind) {
        num14 = 275;
      }
      const obj22 = { enter: obj21, exit: obj23 };
      obj23 = { y: -num4 };
      const merged6 = Object.assign(tmp68);
      obj14 = obj22;
    }
  }
  const items8 = [first];
  const items9 = [first1, onExited];
  const memo = obj.useMemo(() => {
    const items = [first];
    return items;
  }, items8);
  const obj24 = { style: tmp2.display, children: closure_11(channelId(obj6[18]).TransitionGroup, obj25) };
  const callback1 = obj.useCallback((arg0, status, state, cleanUp) => {
    let value;
    const obj = { status: status.status, enter: status.enter, exit: value, state, cleanUp, onExited };
    value = first1.get(arg0);
    const tmp = unpackModuleId;
    const tmp2 = StatusLayer;
    if (value == null) {
      value = point;
    }
    return tmp(tmp2, obj, arg0);
  }, items9);
  obj25 = { items: memo, renderItem: callback1, getItemKey: getStatusItemKey };
  return closure_11(closure_5, obj24);
});
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockStatusDisplay.tsx");

export default memoResult;
export { TransferStatusText };
