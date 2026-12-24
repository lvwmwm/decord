// Module ID: 20543
// Function ID: 20544
// Name: VoicePanelPreJoinContent
// Dependencies: [5, 32, 19, 17, 5249, 5588, 16169, 5986, 502, 5250, 2140, 5330, 5589, 1392, 5590, 5595, 12117, 12120, 1071, 16173, 5602, 21, 5398, 12123, 575, 12116, 504, 6068, 8179, 6239, 12517, 5987, 6876, 5925, 1114, 16304, 7840, 5320, 20533, 1503, 1662, 1715, 14733, 14736, 13519, 7031, 20531, 5939, 5932, 1267, 7139, 9512, 6021, 7022, 13547, 20482, 12265, 7834, 7861, 1259, 19240, 20544, 5431, 5936, 5942, 20546, 12143, 19304, 20547, 2]

// Module 20543 (VoicePanelPreJoinContent)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import Constants2 from "Constants" /* 5602 */;
import Text_Text from "Text/Text" /* 5925 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5932 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5987 */;
import NicknameUtilsDefault from "NicknameUtils" /* 6021 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6239 */;
import CircleErrorIcon from "CircleErrorIcon" /* 7139 */;
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 8179 */;
import FormComponents from "FormComponents" /* 9512 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 12116 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12117 */;
import VoicePanelCardConstants from "VoicePanelCardConstants" /* 12120 */;
import calculateVoicePanelHeaderSpecs from "calculateVoicePanelHeaderSpecs" /* 12123 */;
import CallTransferDockedCall from "CallTransferDockedCall" /* 12143 */;
import StreamActionCreators from "StreamActionCreators" /* 12517 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 13547 */;
import SharedSpaceWarningConstants from "SharedSpaceWarningConstants" /* 16173 */;
import useControlsLockDefault from "useControlsLock" /* 20482 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import GameConsoleStore from "GameConsoleStore" /* 5588 */;
import VoiceChannelBlockedUserStore from "VoiceChannelBlockedUserStore" /* 16169 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import SessionsStore from "SessionsStore" /* 5589 */;
import UserStore from "UserStore" /* 1392 */;
import VoiceStateStore from "VoiceStateStore" /* 5590 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5595 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let _undefined, _undefined2, _undefined3, _undefined4, dependencyMap, embeddedActivitiesForChannel, flag;

let closure_20;
let closure_21;
let closure_22;
let closure_25;
let closure_26;
let closure_27;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp3;
const _modDef1662 = tmp3(1662);
const NativeViewDefault = tmp3(6876);
function StreamPreview(channelId) {
  let I0mOAs;
  let format;
  let items3;
  let obj6;
  let obj8;
  let stream;
  let tmp11Result;
  let voiceState;
  ({ voiceState, stream } = channelId);
  channelId = channelId.channelId;
  let setFocused;
  const tmp = closure_28();
  const context = react.useContext(channelId(setFocused[25]));
  setFocused = context.setFocused;
  const mode = context.mode;
  const obj = stream(setFocused[26]);
  const items = [ChannelStore];
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  let obj3 = stream(setFocused[27]);
  const items1 = [stateFromStores, channelId, stream, setFocused];
  const shouldHideChannelContent = obj3.useShouldHideChannelContent(stateFromStores);
  const callback = react.useCallback(() => {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = obj.isGuildStageVoice();
    }
    if (isGuildStageVoiceResult) {
      const obj5 = StageChannelModalActionCreators;
      obj5.connectAndOpen(stateFromStores);
    } else {
      const obj2 = SelectedChannelActionCreatorsDefault;
      const voiceChannel = obj2.selectVoiceChannel(channelId);
      const obj3 = StreamActionCreators;
      obj3.watchStream(stream, { forceMultiple: true });
      const obj4 = StreamKeyUtils;
      setFocused(obj4.encodeStreamKey(stream));
    }
  }, items1);
  let obj4 = stream(setFocused[26]);
  const items2 = [PermissionStore];
  let isGuildStageVoiceResult;
  const stateFromStores1 = obj4.useStateFromStores(items2, () => PermissionStore.can(constants.CONNECT, stateFromStores));
  if (stateFromStores != null) {
    isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
  }
  if (!isGuildStageVoiceResult) {
    let obj2 = { style: tmp.activityInfoWrapper, children: items3 };
    let obj5 = { variant: "body-sm/semibold", style: tmp.activityInfoHeader, color: "text-default", children: format(I0mOAs, obj6) };
    const tmp2Result = channelId(setFocused[32]);
    const Text = tmp5(tmp3[33]).Text;
    const intl = tmp5(tmp3[34]).intl;
    format = intl.format;
    let username = voiceState.nick;
    I0mOAs = tmp5(tmp3[34]).t.I0mOAs;
    const tmp11 = closure_26;
    if (username == null) {
      username = voiceState.user.username;
    }
    obj6 = { username };
    items3 = [tmp13(Text, obj5), ];
    const obj7 = { style: tmp.previewImageWrapper, children: closure_25(stream(setFocused[35]).VoicePanelStreamPreview, obj8) };
    obj8 = { mode, disabled: !stateFromStores1, stream, illustrated: true, onPress: callback };
    const tmp2Result2 = channelId(setFocused[32]);
    items3[1] = closure_25(tmp2Result2, obj7);
    tmp11Result = tmp11(tmp2Result, obj2);
  } else {
    tmp11Result = null;
  }
  return tmp11Result;
}
function ActivityInfo(activity) {
  let Button;
  let Icon;
  let closure_5;
  let intl;
  let intl2;
  let items6;
  let items7;
  let obj11;
  let obj12;
  let obj13;
  let obj6;
  let obj9;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp8;
  const f123936 = () => {
    const obj = activity(first[39]);
    return obj.getWindowDimensions().width - 2 * (EDGE_GUTTER + 16);
  };
  activity = activity.activity;
  let analyticsLocations = activity.analyticsLocations;
  let application;
  let embeddedActivityJoinability;
  react = undefined;
  let tmp = closure_28();
  const tmp2 = analyticsLocations;
  const items = [activity.applicationId];
  application = embeddedActivityJoinability(analyticsLocations(application[36])(items), 1)[0];
  let obj2 = activity(application[37]);
  const embeddedActivityLocationChannelId = obj2.getEmbeddedActivityLocationChannelId(activity.location);
  let obj3 = react;
  const arr2 = analyticsLocations(application[38])(activity.applicationId, embeddedActivityLocationChannelId);
  const context = react.useContext(analyticsLocations(application[25]));
  const channelId = context.channelId;
  const windowDimensions = context.windowDimensions;
  [r10039, tmp8] = embeddedActivityJoinability(react.useState(f123936), 2);
  embeddedActivityJoinability(react.useState(f123936), 2);
  const items1 = [closure_31, windowDimensions];
  let c0;
  [tmp10, tmp11] = items1;
  const tmp9 = activity(application[40]);
  class VoicePanelPreJoinContentTsx1 {
    constructor() {
      return _undefined.get().width;
    }
  }
  const items2 = [tmp11];
  VoicePanelPreJoinContentTsx1.__closure = items2;
  VoicePanelPreJoinContentTsx1.__workletHash = 4150408530277;
  VoicePanelPreJoinContentTsx1.__initData = tmp10;
  const items3 = [closure_32, , , ];
  const useAnimatedReaction = tmp9.useAnimatedReaction;
  items3[1] = activity(application[41]).scheduleOnRN;
  items3[2] = tmp8;
  items3[3] = EDGE_GUTTER;
  c0 = undefined;
  let c1;
  let c2;
  [tmp12, tmp13, tmp14, tmp15] = items3;
  class VoicePanelPreJoinContentTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0 - 2 * (c2 + 16));
      }
    }
  }
  const items4 = [tmp13, tmp14, tmp15];
  VoicePanelPreJoinContentTsx2.__closure = items4;
  VoicePanelPreJoinContentTsx2.__workletHash = 12447763002016;
  VoicePanelPreJoinContentTsx2.__initData = tmp12;
  const animatedReaction = useAnimatedReaction(VoicePanelPreJoinContentTsx1, VoicePanelPreJoinContentTsx2);
  const tmp4Result = activity(application[42]);
  let obj = { userId: AuthenticationStore.getId(), channelId, application };
  embeddedActivityJoinability = tmp4Result.useEmbeddedActivityJoinability(obj);
  const tmp18 = embeddedActivityJoinability === activity(application[42]).EmbeddedActivityJoinability.CAN_JOIN;
  react = tmp18;
  const items5 = [activity.launchId, analyticsLocations, application, tmp18, channelId, embeddedActivityJoinability];
  const callback = obj3.useCallback(() => {
    let inputApplication;
    let obj = {
      embeddedActivityJoinability,
      handleCanJoin() {
        return closure_0(...arguments);
      }
    };
    const tmp = analyticsLocations(first[43]);
    let closure_0 = channelId(function*(arg0, value) {
      let v3;
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c0 = 2;
          if (0 === analyticsLocations) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const tmp19 = closure_1_5;
              if (tmp19) {
                if (null != inputApplication) {
                  const obj6 = { channelId, applicationId: inputApplication.id, launchId: c0.launchId, inputApplication, analyticsLocations };
                  analyticsLocations = 1;
                  const obj3 = c0(application[43]);
                  c0 = 1;
                  const obj7 = { value: obj3.maybeJoinEmbeddedActivity(obj6), done: false };
                  return obj7;
                }
              } else {
                const obj2 = analyticsLocations(application[29]);
                const voiceChannel = obj2.selectVoiceChannel(channelId);
              }
            }
          } else if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c0 = 3;
          return { value: "JSON", done: null };
        } catch (tmp15) {
          c0 = 3;
          throw tmp15;
        }
      }
    });
    tmp(obj);
  }, items5);
  let tmp22Result = null;
  if (null != application) {
    let obj4 = { style: tmp.activityInfoWrapper, children: items6 };
    let obj5 = { variant: "body-sm/semibold", style: tmp.activityInfoHeader, color: "text-default", children: intl.format(tmp4(tmp3[34]).t["n/IJ6Y"], obj6) };
    const tmp2Result = tmp2(application[32]);
    const Text = tmp4(tmp3[33]).Text;
    intl = tmp4(tmp3[34]).intl;
    obj6 = { n: arr2.length };
    items6 = [closure_25(Text, obj5), ];
    let obj7 = { activeOpacity: 0.7, onPress: callback, style: tmp.previewImageWrapper, accessible: false, children: items7 };
    const PressableOpacity = tmp4(tmp3[45]).PressableOpacity;
    const obj8 = { style: tmp.previewImage, children: closure_25(tmp2(application[46]), obj9) };
    obj9 = { imageBackground: tmp20, aspectRatio: 1.7777777777777777 };
    const tmp2Result3 = tmp2(application[32]);
    items7 = [closure_25(tmp2Result3, obj8), ];
    const obj10 = { style: tmp.joinButtonWrapper, children: closure_25(Button, obj11) };
    obj11 = { text: intl2.formatToPlainString(activity(application[34]).t["YV/hE8"], obj12), size: "sm", iconPosition: "start", variant: "primary-overlay", icon: closure_25(Icon, obj13), onPress: callback };
    const tmp2Result4 = tmp2(application[32]);
    Button = tmp4(tmp3[47]).Button;
    intl2 = tmp4(tmp3[34]).intl;
    obj12 = { name: application.name };
    Icon = tmp4(tmp3[47]).Button.Icon;
    const iconURL = application.getIconURL(20);
    obj13 = { variant: "entity", source: tmp28 };
    class VoicePanelPreJoinContentTsx1 {
      constructor() {
        return _undefined.get().width;
      }
    }
    tmp28[0] = iconURL;
    items7[1] = closure_25(tmp2Result4, obj10);
    items6[1] = closure_26(PressableOpacity, obj7);
    tmp22Result = tmp22(tmp2Result, obj4);
  }
  return tmp22Result;
}
function RoomMembersSection(title) {
  let channelId;
  let guildId;
  let require;
  ({ members: require, channelId: importDefault, guildId: dependencyMap } = title);
  let obj = {
    title: title.title,
    hasIcons: true,
    children: (() => {
      let obj2;
      const items = [];
      const iter = _require[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp3 = nextResult;
        let user = UserStore.getUser(nextResult);
        let tmp6 = user;
        if (null != user) {
          let push = items.push;
          let obj = { user: tmp6, channelId: importDefault, guildId: dependencyMap, nick: obj2.getName(dependencyMap, importDefault, tmp6) };
          let MemberRowItem = FormComponents.MemberRowItem;
          obj2 = NicknameUtilsDefault;
          let arr = push(closure_25(MemberRowItem, obj, tmp3));
        }
        continue;
      }
      return items;
    })()
  };
  const VoicePanelFormSection = FormComponents.VoicePanelFormSection;
  return closure_25(VoicePanelFormSection, obj);
}
function RoomMembers(members) {
  let blockedMembers;
  let intl;
  let intl2;
  let intl5;
  let items1;
  let obj3;
  let obj5;
  let streamingMembers;
  members = members.members;
  ({ streamingMembers, blockedMembers } = members);
  const ignoredMembers = members.ignoredMembers;
  let first;
  let tmp = ignoredMembers;
  const context = first.useContext(blockedMembers(ignoredMembers[25]));
  const channelId = context.channelId;
  const guildId = context.guildId;
  let tmp3 = guildId(first.useState(20), 2);
  first = tmp3[0];
  let closure_6 = tmp3[1];
  const sum = blockedMembers.size + ignoredMembers.size;
  const diff = members.length - sum;
  let tmp7 = closure_26;
  let tmp9 = sum > 0;
  let tmp8 = closure_27;
  if (tmp9) {
    let tmp10 = closure_25;
    let tmp11 = closure_34;
    let obj = { channelId, blockedUserIds: blockedMembers, ignoredUserIds: ignoredMembers };
    tmp9 = closure_25(closure_34, obj);
  }
  const children = [
    tmp9,
    streamingMembers.map((item) => {
      let tmp;
      let tmp2;
      [tmp, tmp2] = item;
      const obj = { channelId, voiceState: tmp, stream: tmp2 };
      return closure_25(StreamPreview, obj, tmp2.ownerId);
    }),
  ,
  ,

  ];
  let tmp12 = blockedMembers.size > 0;
  if (tmp12) {
    let tmp14 = RoomMembersSection;
    let obj2 = { title: intl.formatToPlainString(members(tmp[34]).t.pGJ1Qy, obj3), members: blockedMembers, channelId, guildId };
    let tmp15 = members;
    intl = members(tmp[34]).intl;
    obj3 = { n: blockedMembers.size };
    tmp12 = closure_25(RoomMembersSection, obj2);
  }
  children[2] = tmp12;
  let tmp16 = ignoredMembers.size > 0;
  if (tmp16) {
    const obj4 = { title: intl2.formatToPlainString(members(tmp[34]).t["/pXOCN"], obj5), members: ignoredMembers, channelId, guildId };
    intl2 = members(tmp[34]).intl;
    obj5 = { n: ignoredMembers.size };
    tmp16 = closure_25(RoomMembersSection, obj4);
  }
  children[3] = tmp16;
  let tmp7Result = diff > 0;
  if (tmp7Result) {
    let formatToPlainStringResult;
    const VoicePanelFormSection = members(tmp[51]).VoicePanelFormSection;
    if (0 === sum) {
      const intl4 = tmp21(tmp[34]).intl;
      const obj6 = { n: members.length };
      formatToPlainStringResult = intl4.formatToPlainString(tmp21(tmp[34]).t.vloEU7, obj6);
    } else {
      const intl3 = tmp21(tmp[34]).intl;
      const obj7 = { n: diff };
      formatToPlainStringResult = intl3.formatToPlainString(tmp21(tmp[34]).t.R0h4pE, obj7);
    }
    const obj8 = { hasIcons: true, title: formatToPlainStringResult, children: items1 };
    items1 = [
      (() => {
          const items = [];
          for (const item10007 of members) {
            let tmp = item10007;
            if (items.length >= first) {
              obj.return();
              break;
            } else {
              let hasItem = blockedMembers.has(tmp.user.id);
              if (!hasItem) {
                hasItem = ignoredMembers.has(tmp.user.id);
              }
              if (!hasItem) {
                let push = items.push;
                let obj2 = { user: tmp.user, channelId, guildId, nick: obj3.getName(guildId, channelId, tmp.user), showGameActivity: true };
                let MemberRowItem = FormComponents.MemberRowItem;
                let obj3 = NicknameUtilsDefault;
                let arr = push(closure_25(MemberRowItem, obj2, tmp.user.id));
              }
              continue;
            }
            return items;
          }
        })(),

    ];
    let tmp23 = diff > first;
    if (tmp23) {
      const obj9 = {
        label: intl5.string(members(tmp[34]).t.F4MCUO),
        onPress() {
              return closure_6(first + 20);
            }
      };
      const TableRow = tmp21(tmp[53]).TableRow;
      intl5 = tmp21(tmp[34]).intl;
      tmp23 = closure_25(TableRow, obj9);
    }
    items1[1] = tmp23;
    tmp7Result = tmp7(VoicePanelFormSection, obj8);
  }
  children[4] = tmp7Result;
  return tmp7(tmp8, { children });
}
function PreJoinTransitioner(arg0) {
  let controlsSpecs;
  let obj3;
  let obj4;
  let preJoinContentSize;
  let safeArea;
  let tmp10;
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
  let tmp21;
  let tmp3Result;
  let tmp7;
  let tmp8;
  let tmp9;
  let transitionCleanUp;
  let transitionState;
  let useReducedMotion;
  let windowDimensions;
  ({ transitionState, transitionCleanUp } = arg0);
  const merged = Object.assign(arg0, Object.assign({ transitionState: 0, transitionCleanUp: 0 }));
  let obj = react;
  const tmp3 = importDefault;
  let tmp4 = dependencyMap;
  const tmp2 = closure_28();
  const context = react.useContext(VoicePanelStateContextDefault);
  ({ windowDimensions, controlsSpecs, safeArea, useReducedMotion } = context);
  const YEETED = preJoinContentSize(5431).TransitionStates.YEETED;
  let tmp6 = preJoinContentSize(1662);
  let items = [closure_40, windowDimensions, , , , , , , , , , , , , ];
  const useAnimatedStyle = tmp6.useAnimatedStyle;
  items[2] = roundToNearestPixelDefault;
  items[3] = controlsSpecs;
  items[4] = safeArea;
  items[5] = preJoinContentSize(5936).withSpring;
  items[6] = transitionState;
  items[7] = YEETED;
  items[8] = preJoinContentSize(5942).Reanimated3DefaultSpringConfig;
  items[9] = preJoinContentSize(1662).interpolate;
  items[10] = useReducedMotion;
  items[11] = MODE_CHANGE_PHYSICS;
  items[12] = closure_39;
  items[13] = preJoinContentSize(1715).scheduleOnRN;
  items[14] = transitionCleanUp;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items;
  class VoicePanelPreJoinContentTsx4 {
    constructor() {
      let items2;
      let num2;
      let sum;
      let tmp10;
      let tmp11;
      let tmp12;
      let tmp13;
      let tmp6Result;
      let tmp8;
      let tmp9;
      const height = _undefined.get().height;
      const obj = { paddingBottom: sum + _undefined4.get().bottom, opacity: tmp3(num2, c7), transform: items2 };
      const diff = height - _undefined2(0.8 * height);
      sum = diff + _undefined3.get().height;
      let num = 1;
      num2 = 1;
      const tmp4 = c5;
      const tmp5 = c6;
      if (c5 === c6) {
        num2 = 0;
      }
      const tmp6 = c8;
      if (_undefined5.get()) {
        num = 0;
      }
      const items = [c11, tmp4, tmp5, c12, c13];
      _undefined = undefined;
      _undefined2 = undefined;
      _undefined3 = undefined;
      _undefined4 = undefined;
      [tmp9, tmp10, tmp11, tmp12, tmp13] = items;
      const obj2 = { translateY: _undefined(tmp6Result, tmp8, "respect-motion-settings", VoicePanelPreJoinContentTsx3) };
      tmp6Result = tmp6(num, [0, 1], [0, 400]);
      tmp8 = c10;
      class VoicePanelPreJoinContentTsx3 {
        constructor() {
          flag = arg0;
          if (arg0 === undefined) {
            flag = false;
          }
          if (flag) {
            tmp = closure_0;
            tmp2 = closure_1;
            flag = closure_0 === closure_1;
          }
          if (flag) {
            tmp3 = closure_2;
            tmp4 = closure_3;
            tmp5 = closure_2(closure_3);
          }
          return;
        }
      }
      const items1 = [tmp10, tmp11, tmp12, tmp13];
      VoicePanelPreJoinContentTsx3.__closure = items1;
      VoicePanelPreJoinContentTsx3.__workletHash = 16090134478636;
      VoicePanelPreJoinContentTsx3.__initData = tmp9;
      items2 = [obj2];
      return obj;
    }
  }
  let items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  VoicePanelPreJoinContentTsx4.__closure = items1;
  VoicePanelPreJoinContentTsx4.__workletHash = 16834140678724;
  VoicePanelPreJoinContentTsx4.__initData = tmp7;
  const animatedStyle = useAnimatedStyle(VoicePanelPreJoinContentTsx4);
  preJoinContentSize = obj.useContext(VoicePanelStateContextDefault).preJoinContentSize;
  let items2 = [preJoinContentSize];
  const callback = obj.useCallback((nativeEvent) => {
    const result = preJoinContentSize.set(roundToNearestPixelDefault(nativeEvent.nativeEvent.layout.height));
  }, items2);
  let obj2 = { style: animatedStyle, collapsable: false, children: closure_25(tmp3Result, obj3) };
  const View = _modDef1662.View;
  obj3 = { onLayout: callback, collapsable: false, style: tmp2.contentWrapper, children: closure_25(closure_38, obj4) };
  obj4 = {};
  tmp3Result = NativeViewDefault;
  const merged1 = Object.assign(merged);
  return closure_25(View, obj2);
}
function renderItem(arg0, arg1, transitionState, transitionCleanUp) {
  const obj = { transitionState, transitionCleanUp };
  const merged = Object.assign(arg1);
  return closure_25(PreJoinTransitioner, obj, arg0);
}
function RemoteControlsDrawerHost(channelId) {
  let obj3;
  channelId = channelId.channelId;
  const sessionId = channelId.sessionId;
  const items = [ChannelStore];
  const items1 = [channelId];
  const obj = channelId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId), items1);
  const preJoinContentSize = react.useContext(VoicePanelStateContextDefault).preJoinContentSize;
  const items2 = [preJoinContentSize];
  const callback = react.useCallback((nativeEvent) => {
    const result = preJoinContentSize.set(roundToNearestPixelDefault(nativeEvent.nativeEvent.layout.height));
  }, items2);
  const tmp6 = useControlsLockDefault();
  let closure_0 = tmp6;
  const items3 = [tmp6];
  const effect = react.useEffect(() => {
    closure_0.lock();
    return () => closure_1_0.unlock();
  }, items3);
  let tmp8 = null;
  const tmp = channelId;
  if (null != stateFromStores) {
    const obj2 = { onLayout: callback, collapsable: false, children: closure_25(tmp(20546).CallTransferRemoteControls, obj3) };
    obj3 = { channel: stateFromStores, sessionId };
    const tmp4Result = NativeViewDefault;
    tmp8 = closure_25(tmp4Result, obj2);
  }
  return tmp8;
}
function VoicePanelPreJoinTransitions() {
  let closure_2;
  let guildId;
  const context = react.useContext(guildId(12116));
  const channelId = context.channelId;
  guildId = context.guildId;
  const tmp2 = guildId(19304)(channelId);
  dependencyMap = tmp2;
  let obj = channelId(504);
  let items = [SortedVoiceStateStore, VoiceChannelBlockedUserStore, EmbeddedActivitiesStore, MediaEngineStore, ApplicationStreamingStore];
  let items1 = [tmp2, channelId, guildId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const tmp = closure_2;
    if (!tmp) {
      const getVoiceStatesForChannelAlt = SortedVoiceStateStore.getVoiceStatesForChannelAlt;
      const voiceStatesForChannelAlt = getVoiceStatesForChannelAlt(tmp3, guildId);
      let tmp7 = authStore;
      const blockedUsersForVoiceChannel = authStore.getBlockedUsersForVoiceChannel(tmp3);
      let tmp10 = embeddedActivitiesForChannel;
      const ignoredUsersForVoiceChannel = authStore.getIgnoredUsersForVoiceChannel(tmp3);
      embeddedActivitiesForChannel = embeddedActivitiesForChannel.getEmbeddedActivitiesForChannel(tmp3);
      const obj = {
        members: voiceStatesForChannelAlt,
        activities: embeddedActivitiesForChannel,
        streamingMembers: (() => {
            const items = [];
            if (MediaEngineStore.supports(Features.VIDEO)) {
              const iter = voiceStatesForChannelAlt[Symbol.iterator]();
              const nextResult = iter.next();
              while (iter !== undefined) {
                let tmp7 = nextResult;
                if (nextResult.voiceState.selfStream) {
                  let streamForUser = ApplicationStreamingStore.getStreamForUser(tmp7.user.id, guildId);
                  if (null != streamForUser) {
                    let items1 = [tmp7, ];
                    items1[1] = tmp12;
                    let arr = items.push(items1);
                  }
                }
                continue;
              }
              return items;
            } else {
              return items;
            }
          })(),
        blockedMembers: blockedUsersForVoiceChannel,
        ignoredMembers: ignoredUsersForVoiceChannel
      };
      return obj;
    }
  }, items1, channelId(20547).areVoicePanelPreJoinContentPropsEqual);
  const obj2 = { item: stateFromStores, renderItem };
  return closure_25(channelId(5431).TransitionItem, obj2);
}
let react = react_mod;
const StyleSheet = react_native.StyleSheet;
const MODE_CHANGE_PHYSICS = VoicePanelConstants.MODE_CHANGE_PHYSICS;
const EDGE_GUTTER = VoicePanelCardConstants.EDGE_GUTTER;
({ AnalyticEvents: closure_20, AnalyticsSections: closure_21, Permissions: closure_22 } = Constants);
const constants4 = SharedSpaceWarningConstants.VoiceChannelWarningSurfaces;
const Features = Constants2.Features;
({ jsx: closure_25, jsxs: closure_26, Fragment: closure_27 } = Fragment);
let createStyles = createStyles_mod;
let obj = { contentWrapper: obj2, channelInfoWrapper: { paddingHorizontal: 16 }, subheading: { textAlign: "center", paddingTop: 16, paddingBottom: 16 }, previewImageWrapper: obj3, previewImage: obj4, activityInfoWrapper: { paddingHorizontal: 16 }, activityInfoHeader: { marginBottom: 8 }, joinButtonWrapper: obj5, optInChannelsContainer: { marginHorizontal: 16 }, blockedMemberWarning: obj6, consolePreJoinPadding: { height: 36 } };
obj2 = { paddingTop: EDGE_GUTTER + calculateVoicePanelHeaderSpecs.BASE_VOICE_PANEL_HEADER_HEIGHT + EDGE_GUTTER, gap: 24, paddingBottom: 16 };
createStyles = createStyles.createStyles;
obj3 = { position: "relative", width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.lg, overflow: "hidden", justifyContent: "center", backgroundColor: nativeDefault.colors.BLACK };
obj4 = { opacity: 0.5 };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj5 = { display: "flex", alignItems: "center", justifyContent: "center" };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj6 = { display: "flex", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.xs, borderColor: nativeDefault.colors.ICON_FEEDBACK_WARNING, borderWidth: 1, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING, marginHorizontal: nativeDefault.space.PX_16 };
let closure_28 = createStyles(obj);
let closure_30 = react.memo(function ChannelInfo(hasMembers) {
  let Text;
  let intl;
  let obj2;
  hasMembers = hasMembers.hasMembers;
  const tmp = closure_28();
  let tmp2 = null;
  if (!hasMembers) {
    const obj = { style: tmp.channelInfoWrapper, children: closure_25(Text, obj2) };
    obj2 = { variant: "body-sm/medium", color: "text-default", style: tmp.subheading, children: intl.string(intl6.t.sS2J0G) };
    const tmp6 = NativeViewDefault;
    Text = Text_Text.Text;
    intl = intl6.intl;
    tmp2 = closure_25(tmp6, obj);
  }
  return tmp2;
});
let closure_31 = { code: "(function VoicePanelPreJoinContentTsx1(){let[windowDimensions]=this.__closure;return windowDimensions.get().width;})" };
let closure_32 = { code: "(function VoicePanelPreJoinContentTsx2(width,previous){let[scheduleOnRN,setActivityPreviewWidth,EDGE_GUTTER]=this.__closure;if(width===previous)return;scheduleOnRN(setActivityPreviewWidth,width-(EDGE_GUTTER+16)*2);})" };
let closure_34 = react.memo(function BlockedMembersWarning(blockedUserIds) {
  let channelId;
  let ignoredUserIds;
  let items;
  let items1;
  let stringResult1;
  blockedUserIds = blockedUserIds.blockedUserIds;
  ({ channelId, ignoredUserIds } = blockedUserIds);
  const obj = { name: discord_common_AnalyticsUtils.ImpressionNames.VOICE_CHANNEL_BLOCKED_USER_WARNING, properties: { channel_id: channelId, blocked_user_ids: Array.from(blockedUserIds), warning_surface: constants4.PRE_JOIN_SHEET } };
  const tmp = closure_28();
  const tmp4 = useTrackImpressionDefault;
  ({ channel_id: channelId, blocked_user_ids: Array.from(blockedUserIds), warning_surface: constants4.PRE_JOIN_SHEET });
  tmp4(obj);
  size = ignoredUserIds.size;
  const size2 = blockedUserIds.size;
  const intl = intl6.intl;
  const stringResult = intl.string(intl6.t.CjrALd);
  if (size2 > 0) {
    if (size > 0) {
      const intl4 = tmp5(1114).intl;
      stringResult1 = intl4.string(tmp5(1114).t.MpRfpC);
    }
    const obj3 = { style: tmp.blockedMemberWarning, children: items };
    items = [, ];
    const tmp2Result = NativeViewDefault;
    items[0] = closure_25(CircleErrorIcon.CircleErrorIcon, { color: "text-feedback-warning" });
    const obj4 = { variant: "body-sm/semibold", color: "interactive-text-active", style: { flexShrink: 1 }, children: items1 };
    items1 = [stringResult1, " ", ];
    let tmp11Result = null;
    const Text = tmp5(5925).Text;
    const tmp11 = closure_25;
    if (null != stringResult) {
      const obj5 = { variant: "heading-xs/semibold", children: stringResult };
      tmp11Result = tmp11(tmp5(5925).Text, obj5);
    }
    items1[2] = tmp11Result;
    items[1] = closure_26(Text, obj4);
    return closure_26(tmp2Result, obj3);
  }
  if (size > 0) {
    const intl3 = tmp5(1114).intl;
    const obj6 = { n: size };
    stringResult1 = intl3.format(tmp5(1114).t.u9trAZ, obj6);
  } else {
    const intl2 = tmp5(1114).intl;
    const obj7 = { n: size2 };
    stringResult1 = intl2.format(tmp5(1114).t["6X29zb"], obj7);
  }
});
let closure_37 = react.memo(function ConsoleConnectionPadding(channelId) {
  channelId = channelId.channelId;
  const tmp = closure_28();
  let obj = channelId(504);
  const items = [AuthenticationStore, GameConsoleStore, VoiceStateStore, SessionsStore];
  const items1 = [channelId];
  let tmp3 = null;
  if (obj.useStateFromStores(items, () => {
    const id = AuthenticationStore.getId();
    const voiceStateForSession = VoiceStateStore.getVoiceStateForSession(id, GameConsoleStore.getRemoteSessionId());
    const awaitingRemoteSessionInfo = GameConsoleStore.getAwaitingRemoteSessionInfo();
    channelId = undefined;
    if (awaitingRemoteSessionInfo != null) {
      channelId = awaitingRemoteSessionInfo.channelId;
    }
    let tmp6 = channelId === channelId;
    if (!tmp6) {
      let channelId1;
      if (voiceStateForSession != null) {
        channelId1 = voiceStateForSession.channelId;
      }
      let tmp8 = channelId1 === tmp5;
      if (tmp8) {
        let str;
        const getSessionById = SessionsStore.getSessionById;
        if (voiceStateForSession != null) {
          str = voiceStateForSession.sessionId;
        }
        if (str == null) {
          str = "";
        }
        tmp8 = null != getSessionById(str);
      }
      tmp6 = tmp8;
    }
    return tmp6;
  }, items1)) {
    const tmp5 = importDefault;
    const obj2 = { style: tmp.consolePreJoinPadding };
    tmp3 = closure_25(NativeViewDefault, obj2);
  }
  return tmp3;
});
let closure_38 = react.memo(function VoicePanelPreJoinContentInner(members) {
  members = members.members;
  const blockedMembers = members.blockedMembers;
  const ignoredMembers = members.ignoredMembers;
  const activities = members.activities;
  let analyticsLocations;
  const streamingMembers = members.streamingMembers;
  let tmp2 = blockedMembers;
  const tmp = closure_28();
  const context = analyticsLocations.useContext(blockedMembers(ignoredMembers[25]));
  const channelId = context.channelId;
  const guildId = context.guildId;
  let obj = members(ignoredMembers[26]);
  const items = [ChannelStore];
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp6 = blockedMembers(ignoredMembers[56])(stateFromStores);
  const tmp7 = blockedMembers(ignoredMembers[57]);
  analyticsLocations = tmp7(blockedMembers(ignoredMembers[58]).VOICE_PANEL_PRE_JOIN).analyticsLocations;
  const items1 = [channelId, guildId, analyticsLocations];
  const effect = analyticsLocations.useEffect(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { guild_id: guildId, channel_id: channelId, location_stack: analyticsLocations };
    obj.track(constants.VIEW_VOICE_CHANNEL, obj2);
  }, items1);
  const items2 = [members, blockedMembers, ignoredMembers];
  const memo = analyticsLocations.useMemo(() => members.filter((user) => {
    const hasItem = set.has(user.user.id);
    const tmp2 = !hasItem && !set2.has(user.user.id);
    return tmp2;
  }), items2);
  const tmp10 = blockedMembers(ignoredMembers[55])();
  let closure_0 = tmp10;
  const items3 = [tmp10];
  const effect1 = analyticsLocations.useEffect(() => {
    closure_0.lock();
    return () => closure_1_0.unlock();
  }, items3);
  let obj2 = { hasMembers: members.length > 0 };
  const items4 = [closure_25(closure_30, obj2), , , , , ];
  let tmp14Result = null;
  const tmp12 = closure_26;
  const tmp13 = closure_27;
  if (tmp6) {
    const obj3 = { style: tmp.optInChannelsContainer, channel: stateFromStores, analyticsSection: constants2.CHANNEL };
    tmp14Result = tmp14(tmp2(tmp3[60]), obj3);
  }
  items4[1] = tmp14Result;
  items4[2] = activities.map((activity) => {
    const obj = { activity, analyticsLocations };
    return closure_25(ActivityInfo, obj, activity.launchId);
  });
  let tmp14Result3 = members.length > 0 || blockedMembers.size > 0 || ignoredMembers.size > 0;
  if (tmp14Result3) {
    const obj4 = { members, streamingMembers, blockedMembers, ignoredMembers };
    tmp14Result3 = tmp14(RoomMembers, obj4);
  }
  items4[3] = tmp14Result3;
  let tmp14Result4 = null != guildId;
  if (tmp14Result4) {
    const obj5 = { members: memo, guildId };
    tmp14Result4 = tmp14(tmp2(tmp3[61]), obj5);
  }
  const obj6 = { children: items4 };
  items4[4] = tmp14Result4;
  items4[5] = closure_25(closure_37, { channelId });
  return tmp12(tmp13, obj6);
});
let closure_39 = { code: "(function VoicePanelPreJoinContentTsx3(finished=false){let[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]=this.__closure;finished&&transitionState===workletTransitionStatesYeeted&&scheduleOnRN(transitionCleanUp);})" };
let closure_40 = { code: "(function VoicePanelPreJoinContentTsx4(){let[windowDimensions,roundToNearestPixel,controlsSpecs,safeArea,withSpring,transitionState,workletTransitionStatesYeeted,Reanimated3DefaultSpringConfig,interpolate,useReducedMotion,MODE_CHANGE_PHYSICS,_worklet_16090134478636_init_data,scheduleOnRN,transitionCleanUp]=this.__closure;const{height:windowHeight}=windowDimensions.get();return{paddingBottom:windowHeight-roundToNearestPixel(windowHeight*0.8)+controlsSpecs.get().height+safeArea.get().bottom,opacity:withSpring(transitionState===workletTransitionStatesYeeted?0:1,Reanimated3DefaultSpringConfig),transform:[{translateY:withSpring(interpolate(!useReducedMotion.get()&&transitionState===workletTransitionStatesYeeted?1:0,[0,1],[0,400]),MODE_CHANGE_PHYSICS,'respect-motion-settings',function VoicePanelPreJoinContentTsx3Factory([_worklet_16090134478636_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]){const VoicePanelPreJoinContentTsx3=function(finished=false){finished&&transitionState===workletTransitionStatesYeeted&&scheduleOnRN(transitionCleanUp);};VoicePanelPreJoinContentTsx3.__closure=[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp];VoicePanelPreJoinContentTsx3.__workletHash=16090134478636;VoicePanelPreJoinContentTsx3.__initData=_worklet_16090134478636_init_data;return VoicePanelPreJoinContentTsx3;}([_worklet_16090134478636_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]))}]};})" };
const memoResult = react.memo(function VoicePanelPreJoinWrapper() {
  let tmp4;
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  const obj = CallTransferDockedCall;
  const remoteControlsSessionId = obj.useRemoteControlsSessionId(channelId);
  if (null != remoteControlsSessionId) {
    const obj2 = { channelId, sessionId: remoteControlsSessionId };
    tmp4 = closure_25(RemoteControlsDrawerHost, obj2);
  } else {
    tmp4 = closure_25(VoicePanelPreJoinTransitions, {});
  }
  return tmp4;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/prejoin/VoicePanelPreJoinContent.tsx");

export default memoResult;
