// Module ID: 18927
// Function ID: 18928
// Name: VoicePanelDockStatusViews
// Dependencies: [19, 17, 5311, 5514, 5162, 5174, 5252, 6151, 1390, 18926, 11791, 21, 5310, 575, 1382, 18928, 11766, 504, 18929, 6778, 1189, 5831, 1114, 6857, 5927, 6893, 6896, 5926, 1660, 5857, 18930, 7703, 12763, 5822, 5842, 13535, 13539, 6027, 2]
// Exports: DockChannelIcon, DockChannelTitle, DockFace, DockUserTitle, DockYouTitle

// Module 18927 (VoicePanelDockStatusViews)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5831 */;
import spring_spring from "spring/spring" /* 5842 */;
import timing_timing from "timing/timing" /* 5857 */;
import useChannelName from "useChannelName" /* 5927 */;
import isRoleRequiredDefault from "isRoleRequired" /* 6857 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11766 */;
import VoicePanelDockStatusStore from "VoicePanelDockStatusStore" /* 18926 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import SoundboardStore from "SoundboardStore" /* 5514 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import GuildStore from "GuildStore" /* 5174 */;
import RelationshipStore from "RelationshipStore" /* 5252 */;
import SpeakingStore from "SpeakingStore" /* 6151 */;
import UserStore from "UserStore" /* 1390 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 11791 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault, set;

let DOCK_TILE_RADIUS;
let DOCK_TILE_SIZE;
let closure_14;
let closure_16;
let closure_17;
let num;
let obj2;
let obj3;
let result;
let size;
let size1;
let size2;
let size3;
let react = react_mod;
const StyleSheet = react_native.StyleSheet;
let View = react_native.View;
let closure_13 = VoicePanelDockStatusStore.useDockUserPlayingSoundboardId;
({ DOCK_FADE_TIMING: closure_14, DOCK_TILE_RADIUS, DOCK_TILE_SIZE } = VoicePanelDockConstants);
const DOCK_GLYPH_GAP = VoicePanelDockConstants.DOCK_GLYPH_GAP;
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
const sum = DOCK_TILE_SIZE + 4;
let createStyles = createStyles_mod;
let obj = { face: obj2, avatar: size, avatarImage: { width: "100%", height: "100%" }, ring: size1, halo: { position: "absolute", top: "50%", left: "50%", width: 50, height: 50, marginTop: -25, marginLeft: -25 }, haloDisc: obj3, guildIcon: size2, guildIconAsset: { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, borderRadius: DOCK_TILE_RADIUS }, avatarShadow: size3, titleRow: { flexDirection: "row", alignItems: "center", gap: DOCK_GLYPH_GAP }, title: { flexShrink: 1 }, soundboardEmoji: { width: 16, height: 16 }, soundboardEmojiText: { height: 16, fontSize: num, lineHeight: 20 } };
obj2 = { alignItems: "center", justifyContent: "center" };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
size = { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, borderRadius: DOCK_TILE_SIZE / 2, overflow: "hidden" };
size1 = { position: "absolute", top: "50%", left: "50%", marginTop: result, marginLeft: result, width: sum, height: sum, borderRadius: sum / 2, borderWidth: 1 };
result = -sum / 2;
obj3 = { borderRadius: 25 };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
size2 = { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, borderRadius: DOCK_TILE_RADIUS, outlineWidth: 1, outlineColor: nativeDefault.colors.BORDER_SUBTLE, outlineStyle: "solid", outlineOffset: -1 };
size3 = { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, borderRadius: nativeDefault.radii.round };
num = undefined;
if (PlatformUtils.isIOS()) {
  num = 16;
}
let closure_19 = createStyles(obj);
let closure_20 = { code: "(function VoicePanelDockStatusViewsTsx1(){let[contentFade,ringingOpacity]=this.__closure;return{opacity:contentFade.get()*ringingOpacity.get()};})" };
let closure_21 = { code: "(function VoicePanelDockStatusViewsTsx2(){let[progress,DOCK_TILE_SIZE,RING_BOX]=this.__closure;const value=progress.get();const startScale=DOCK_TILE_SIZE/RING_BOX;return{opacity:Math.min(value*2,1),transform:[{scale:startScale+(1-startScale)*value}]};})" };
let closure_22 = react.memo(function DockSpeakingRing(speaking) {
  let items3;
  let sharedValue;
  let tmp10;
  let tmp11;
  let tmp8;
  let tmp9;
  speaking = speaking.speaking;
  let ICON_VOICE_SPEAKING = speaking.color;
  if (ICON_VOICE_SPEAKING === undefined) {
    ICON_VOICE_SPEAKING = sharedValue(575).colors.ICON_VOICE_SPEAKING;
  }
  const tmp3 = closure_19();
  let obj = speaking(5822);
  const token = obj.useToken(ICON_VOICE_SPEAKING);
  let obj2 = speaking(1660);
  sharedValue = obj2.useSharedValue(0);
  let items = [sharedValue, speaking];
  const effect = react.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (speaking) {
      num = 1;
    }
    const result = set(withSpring(num, { mass: 0.3, damping: 16, stiffness: 400 }));
  }, items);
  const items1 = [closure_21, sharedValue, DOCK_TILE_SIZE, closure_18];
  let c0;
  let c1;
  let c2;
  [tmp8, tmp9, tmp10, tmp11] = items1;
  const obj3 = speaking(1660);
  class VoicePanelDockStatusViewsTsx2 {
    constructor() {
      let items;
      const value = _undefined.get();
      const result = c1 / c2;
      const obj = { opacity: Math.min(2 * value, 1), transform: items };
      items = [];
      const obj2 = { scale: result + (1 - result) * value };
      items[0] = obj2;
      return obj;
    }
  }
  const items2 = [tmp9, tmp10, tmp11];
  VoicePanelDockStatusViewsTsx2.__closure = items2;
  VoicePanelDockStatusViewsTsx2.__workletHash = 15493241536198;
  VoicePanelDockStatusViewsTsx2.__initData = tmp8;
  const animatedStyle = obj3.useAnimatedStyle(VoicePanelDockStatusViewsTsx2);
  const obj4 = { style: items3, pointerEvents: "none" };
  items3 = [tmp3.ring, { borderColor: token }, animatedStyle];
  return closure_16(sharedValue(1660).View, obj4);
});
let closure_23 = { code: "(function VoicePanelDockStatusViewsTsx3(){let[progress,RING_BOX,HALO_SPEAKING_SIZE]=this.__closure;const value=progress.get();const startScale=RING_BOX/HALO_SPEAKING_SIZE;return{opacity:0.15*Math.min(value*2,1),transform:[{scale:startScale+(1-startScale)*value}]};})" };
let closure_24 = react.memo(function DockSpeakerHalo(isSpeaking) {
  let items3;
  let items4;
  let obj6;
  let obj7;
  let sharedValue;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp14;
  let tmp9;
  isSpeaking = isSpeaking.isSpeaking;
  let ICON_VOICE_SPEAKING = isSpeaking.color;
  const userId = isSpeaking.userId;
  if (ICON_VOICE_SPEAKING === undefined) {
    ICON_VOICE_SPEAKING = sharedValue(575).colors.ICON_VOICE_SPEAKING;
  }
  const tmp3 = closure_19();
  let obj = isSpeaking(5822);
  const token = obj.useToken(ICON_VOICE_SPEAKING);
  let obj2 = isSpeaking(13535);
  const voicePanelDockSpeakerLevelProps = obj2.useVoicePanelDockSpeakerLevelProps();
  const obj3 = isSpeaking(1660);
  sharedValue = obj3.useSharedValue(0);
  let items = [sharedValue, isSpeaking];
  const effect = react.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (isSpeaking) {
      num = 1;
    }
    const result = set(withSpring(num, { mass: 0.3, damping: 16, stiffness: 400 }));
  }, items);
  const items1 = [closure_23, sharedValue, closure_18, 42];
  let c0;
  let c1;
  let c2;
  [tmp9, tmp10, tmp11, tmp12] = items1;
  const obj4 = isSpeaking(1660);
  class VoicePanelDockStatusViewsTsx3 {
    constructor() {
      let items;
      const value = _undefined.get();
      const result = c1 / c2;
      const obj = { opacity: 0.15 * Math.min(2 * value, 1), transform: items };
      items = [];
      const obj2 = { scale: result + (1 - result) * value };
      items[0] = obj2;
      return obj;
    }
  }
  const items2 = [tmp10, tmp11, tmp12];
  VoicePanelDockStatusViewsTsx3.__closure = items2;
  VoicePanelDockStatusViewsTsx3.__workletHash = 4795763946999;
  VoicePanelDockStatusViewsTsx3.__initData = tmp9;
  const animatedStyle = obj4.useAnimatedStyle(VoicePanelDockStatusViewsTsx3);
  const obj5 = { style: items3, pointerEvents: "none", children: closure_16(tmp14, obj6) };
  items3 = [tmp3.halo, animatedStyle];
  View = sharedValue(1660).View;
  obj6 = { style: StyleSheet.absoluteFill, userId, minScale: 0.84, maxScale: 1, children: closure_16(View, obj7) };
  tmp14 = sharedValue(13539);
  const merged = Object.assign(voicePanelDockSpeakerLevelProps);
  obj7 = { style: items4 };
  items4 = [tmp3.haloDisc, { backgroundColor: token }];
  return closure_16(View, obj5);
});
let closure_25 = { code: "(function VoicePanelDockStatusViewsTsx4(){let[interpolate,dim,dimmedOpacity]=this.__closure;return{opacity:interpolate(dim.get(),[0,1],[1,dimmedOpacity])};})" };
size = size_mod;
let result1 = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockStatusViews.tsx");

export function DockChannelIcon(streaming) {
  let Avatar;
  let items4;
  let items5;
  let obj10;
  let obj5;
  let obj6;
  let obj9;
  let tmp13;
  let tmp2Result;
  let tmp2Result3;
  let tmp2Result4;
  streaming = streaming.streaming;
  let channelId;
  let guildId;
  const tmp = closure_19();
  const tmp4 = guildId(18928);
  const tmp4Result = tmp4(channelId(575).Shadow.SHADOW_MEDIUM);
  const context = react.useContext(guildId(11766));
  channelId = context.channelId;
  guildId = context.guildId;
  const items = [GuildStore];
  const items1 = [guildId];
  const obj = channelId(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId), items1);
  const items2 = [ChannelStore, UserStore];
  const items3 = [channelId, guildId];
  const obj2 = channelId(504);
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    if (null != guildId) {
      return null;
    } else {
      const channel = ChannelStore.getChannel(channelId);
      let first;
      if (channel != null) {
        const recipients = channel.recipients;
        if (recipients != null) {
          first = recipients[0];
        }
      }
      let user = null;
      if (null != first) {
        user = UserStore.getUser(first);
      }
      return user;
    }
  }, items3);
  if (null != stateFromStores) {
    const obj3 = { style: items4, children: closure_16(tmp2Result, obj5) };
    items4 = [tmp.guildIcon, ];
    const obj4 = { boxShadow: tmp4Result };
    items4[1] = obj4;
    obj5 = { streaming, children: closure_16(tmp2Result3, obj6) };
    obj6 = { guild: stateFromStores, size: channelId(6778).GuildIconSizes.SMALL_32, style: tmp.guildIconAsset };
    tmp2Result = guildId(18929);
    tmp2Result3 = guildId(6778);
    tmp13 = closure_16(View, obj3);
  } else {
    tmp13 = null;
    if (null != stateFromStores1) {
      const obj7 = { style: items5, children: closure_16(tmp2Result4, obj9) };
      items5 = [tmp.avatarShadow, ];
      const obj8 = { boxShadow: tmp4Result };
      items5[1] = obj8;
      obj9 = { streaming, children: closure_16(Avatar, obj10) };
      obj10 = { user: stateFromStores1, guildId: "t", size: channelId(1189).AvatarSizes.REFRESH_MEDIUM_32 };
      tmp2Result4 = guildId(18929);
      Avatar = tmp5(1189).Avatar;
      tmp13 = closure_16(View, obj7);
    }
  }
  return tmp13;
}
export function DockYouTitle() {
  let intl;
  const obj = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: intl.string(intl2.t.LuZzxn) };
  const Text = Text_Text.Text;
  intl = intl2.intl;
  return authStore3(Text, obj);
}
export function DockChannelTitle() {
  let VoiceNormalIcon;
  let items4;
  let tmp = closure_19();
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  let obj = channelId(504);
  const items = [ChannelStore];
  const items1 = [channelId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const tmp = isRoleRequiredDefault;
    return tmp(ChannelStore.getChannel(channelId));
  }, items1);
  const items2 = [ChannelStore, UserStore, RelationshipStore];
  const items3 = [channelId];
  const obj3 = { style: tmp.titleRow, children: items4 };
  const obj2 = channelId(504);
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    let channelName;
    const channel = ChannelStore.getChannel(channelId);
    if (null != channel) {
      const obj = useChannelName;
      channelName = obj.computeChannelName(channel, UserStore, RelationshipStore);
    } else {
      const intl = intl2.intl;
      channelName = intl.string(intl2.t.zLZPmk);
    }
    return channelName;
  }, items3);
  const tmp7 = closure_17;
  const tmp8 = View;
  if (stateFromStores) {
    VoiceNormalIcon = tmp4(6893).VoiceLockIcon;
  } else {
    VoiceNormalIcon = tmp4(6896).VoiceNormalIcon;
  }
  items4 = [, ];
  const obj4 = { size: "sm", color: nativeDefault.colors.ICON_DEFAULT };
  items4[0] = closure_16(VoiceNormalIcon, obj4);
  const obj5 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.title, children: stateFromStores1 };
  items4[1] = closure_16(channelId(5831).Text, obj5);
  return tmp7(tmp8, obj3);
}
export function DockUserTitle(userId) {
  let closure_1;
  let items8;
  let items9;
  let ref;
  let str2;
  let tmp15;
  let tmp16;
  let tmp17;
  let useReducedMotion;
  userId = userId.userId;
  let flag = userId.ringing;
  const dimmed = userId.dimmed;
  if (flag === undefined) {
    flag = false;
  }
  importDefault = undefined;
  let sharedValue;
  react = undefined;
  const tmp = closure_19();
  let obj = react;
  const context = react.useContext(require("VoicePanelStateContext"));
  const channelId = context.channelId;
  const guildId = context.guildId;
  const items = [UserStore];
  const items1 = [userId];
  const obj2 = userId(sharedValue[17]);
  const stateFromStores = obj2.useStateFromStores(items, () => UserStore.getUser(userId), items1);
  const obj3 = userId(sharedValue[27]);
  let name = obj3.useName(guildId, channelId, stateFromStores);
  const tmp7 = closure_13(channelId, userId);
  importDefault = tmp7;
  const items2 = [SoundboardStore];
  const items3 = [tmp7];
  const obj4 = userId(sharedValue[17]);
  const stateFromStores1 = obj4.useStateFromStores(items2, () => {
    let soundById;
    if (null != closure_1) {
      soundById = SoundboardStore.getSoundById(tmp);
    }
    return soundById;
  }, items3);
  let soundId;
  if (stateFromStores1 != null) {
    soundId = stateFromStores1.soundId;
  }
  if (soundId == null) {
    soundId = null;
  }
  const tmp5Result = userId(sharedValue[28]);
  sharedValue = tmp5Result.useSharedValue(1);
  react = obj.useRef(true);
  const items4 = [sharedValue, soundId];
  const effect = obj.useEffect(() => {
    if (ref.current) {
      tmp.current = false;
    } else {
      const result = sharedValue.set(0);
      set = sharedValue.set;
      const obj = timing_timing;
      const result1 = set(obj.withTiming(1, gesture));
    }
  }, items4);
  const items5 = [AccessibilityStore];
  const tmp5Result3 = userId(sharedValue[17]);
  const stateFromStores2 = tmp5Result3.useStateFromStores(items5, () => useReducedMotion.useReducedMotion);
  const tmp2Result = require("useRingingOpacity");
  if (flag) {
    flag = !stateFromStores2;
  }
  const obj5 = { initialOpacity: 1, pulseOpacity: userId(sharedValue[30]).RINGING_LOW_OPACITY, startDelay: 0 };
  const items6 = [closure_20, sharedValue, tmp2Result(flag, obj5)];
  let c0;
  let c1;
  [tmp15, tmp16, tmp17] = items6;
  const tmp2ResultResult = tmp2Result(flag, obj5);
  const tmp5Result4 = userId(sharedValue[28]);
  class VoicePanelDockStatusViewsTsx1 {
    constructor() {
      let value;
      const obj = { opacity: value * _undefined2.get() };
      value = _undefined.get();
      return obj;
    }
  }
  const items7 = [tmp16, tmp17];
  VoicePanelDockStatusViewsTsx1.__closure = items7;
  VoicePanelDockStatusViewsTsx1.__workletHash = 6072831087442;
  VoicePanelDockStatusViewsTsx1.__initData = tmp15;
  let str = "text-default";
  const animatedStyle = tmp5Result4.useAnimatedStyle(VoicePanelDockStatusViewsTsx1);
  if (null == stateFromStores1) {
    str = "text-default";
    if (dimmed) {
      str = "text-subtle";
    }
  }
  let tmp19 = null != stateFromStores1;
  if (tmp19) {
    tmp19 = null != stateFromStores1.emojiId || null != stateFromStores1.emojiName;
  }
  const obj6 = { style: items8, children: items9 };
  items8 = [tmp.titleRow, animatedStyle];
  let tmp23Result = null;
  View = tmp2(tmp3[28]).View;
  const tmp21 = closure_17;
  if (null != stateFromStores1) {
    tmp23Result = null;
    if (tmp19) {
      ({ soundboardEmoji: obj10.fastImageStyle, soundboardEmojiText: obj10.textEmojiStyle } = tmp);
      const obj7 = { fastImageStyle: null, textEmojiStyle: null, src: require("getSoundboardEmojiUrl")(stateFromStores1, 16), name: str2 };
      str2 = stateFromStores1.emojiName;
      const tmp23 = closure_16;
      const tmp2Result2 = require("Emoji");
      if (str2 == null) {
        str2 = "";
      }
      tmp23Result = tmp23(tmp2Result2, obj7);
    }
  }
  items9 = [tmp23Result, ];
  const obj8 = { variant: "body-md/medium", color: str, lineClamp: 1, style: tmp.title, children: name };
  const Text = tmp5(tmp3[21]).Text;
  const tmp25 = closure_16;
  if (null != stateFromStores1) {
    name = stateFromStores1.name;
  }
  items9[1] = tmp25(Text, obj8);
  return tmp21(View, obj6);
}
export function DockFace(userId) {
  let REDESIGN_INPUT_CONTROL_SELECTED;
  let items8;
  let items9;
  let obj8;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  userId = userId.userId;
  const dimmed = userId.dimmed;
  let entered = userId.entered;
  let guildId;
  let stateFromStores;
  let sharedValue;
  const tmp = closure_19();
  let obj = stateFromStores;
  const tmp2 = dimmed;
  const context = stateFromStores.useContext(dimmed(guildId[16]));
  guildId = context.guildId;
  const channelId = context.channelId;
  let items = [UserStore];
  const items1 = [userId];
  const obj2 = userId(guildId[17]);
  stateFromStores = obj2.useStateFromStores(items, () => UserStore.getUser(userId), items1);
  const items2 = [SpeakingStore];
  const items3 = [userId];
  const obj3 = userId(guildId[17]);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => SpeakingStore.isSpeaking(userId), items3);
  const tmp8 = null != closure_13(channelId, userId);
  if (tmp8) {
    REDESIGN_INPUT_CONTROL_SELECTED = tmp2(tmp3[13]).colors.REDESIGN_INPUT_CONTROL_SELECTED;
  }
  const items4 = [stateFromStores, guildId];
  const memo = obj.useMemo(() => {
    let avatarSource;
    const obj = stateFromStores;
    if (stateFromStores != null) {
      avatarSource = obj.getAvatarSource(guildId, false, DOCK_TILE_SIZE);
    }
    return avatarSource;
  }, items4);
  let num = 0;
  const useSharedValue = userId(tmp3[28]).useSharedValue;
  userId(guildId[28]);
  if (dimmed) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const items5 = [sharedValue, dimmed];
  const effect = obj.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (dimmed) {
      num = 1;
    }
    const result = set(withTiming(num, gesture));
  }, items5);
  const items6 = [closure_25, , , ];
  const useAnimatedStyle = userId(tmp3[28]).useAnimatedStyle;
  userId(guildId[28]);
  items6[1] = userId(guildId[28]).interpolate;
  items6[2] = sharedValue;
  items6[3] = 0.5;
  let c0;
  let c1;
  let c2;
  [tmp15, tmp16, tmp17, tmp18] = items6;
  class VoicePanelDockStatusViewsTsx4 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), [0, 1], items) };
      items = [1, c2];
      return obj;
    }
  }
  const items7 = [tmp16, tmp17, tmp18];
  VoicePanelDockStatusViewsTsx4.__closure = items7;
  VoicePanelDockStatusViewsTsx4.__workletHash = 4994476425561;
  VoicePanelDockStatusViewsTsx4.__initData = tmp15;
  const animatedStyle = useAnimatedStyle(VoicePanelDockStatusViewsTsx4);
  const obj4 = { style: items8, pointerEvents: "none", children: items9 };
  items8 = [tmp.face, animatedStyle];
  let tmp21 = entered;
  View = tmp2(tmp3[28]).View;
  const tmp20 = closure_17;
  if (entered) {
    const obj5 = { userId, isSpeaking: stateFromStores1 || tmp8, color: REDESIGN_INPUT_CONTROL_SELECTED };
    tmp21 = closure_16(closure_24, obj5);
  }
  items9 = [tmp21, , ];
  if (entered) {
    const obj6 = { speaking: stateFromStores1 || tmp8, color: REDESIGN_INPUT_CONTROL_SELECTED };
    entered = closure_16(closure_22, obj6);
  }
  items9[1] = entered;
  let tmp26 = null;
  if (null != memo) {
    const obj7 = { style: tmp.avatar, children: closure_16(tmp2(guildId[37]), obj8) };
    obj8 = { style: tmp.avatarImage, source: memo };
    tmp26 = closure_16(View, obj7);
  }
  items9[2] = tmp26;
  return tmp20(View, obj4);
}
