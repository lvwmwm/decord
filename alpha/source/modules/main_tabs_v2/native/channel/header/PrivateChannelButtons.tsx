// Module ID: 15271
// Function ID: 15272
// Name: PrivateChannelButtons
// Dependencies: [19, 17, 5578, 5250, 2140, 5340, 1392, 5591, 9303, 1071, 5593, 5301, 9304, 5603, 21, 1189, 5398, 575, 504, 12306, 15272, 8666, 15273, 7908, 9307, 10822, 15274, 5848, 15275, 1114, 15276, 12486, 12509, 5786, 5835, 15299, 2128, 7032, 7588, 15301, 8158, 6114, 1259, 15302, 4499, 6997, 9308, 6962, 15258, 10947, 9324, 6992, 9312, 9310, 5926, 15304, 11421, 2]

// Module 15271 (PrivateChannelButtons)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl8 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ChangelogConstants from "ChangelogConstants" /* 5301 */;
import ChannelRTCStore2 from "ChannelRTCStore" /* 5578 */;
import CallConstants from "CallConstants" /* 5593 */;
import Constants2 from "Constants" /* 5603 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5786 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import useAlertStore from "useAlertStore" /* 5848 */;
import MagnifyingGlassIcon from "MagnifyingGlassIcon" /* 7588 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import ChannelDetailsStore from "ChannelDetailsStore" /* 9303 */;
import TrackingConstants from "TrackingConstants" /* 9304 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9308 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9324 */;
import getPrivateChannelCallDefault from "getPrivateChannelCall" /* 10822 */;
import TrackingDefault from "Tracking" /* 12509 */;
import ConfirmStartCall from "ConfirmStartCall" /* 15274 */;
import VoicePanelVideoGuardErrorAlert from "VoicePanelVideoGuardErrorAlert" /* 15275 */;
import ChannelHeader from "ChannelHeader" /* 15276 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import VoiceStateStore from "VoiceStateStore" /* 5591 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const VoicePanelVideoGuardErrorAlertDefault = VoicePanelVideoGuardErrorAlert;
const ChannelRTCStore = ChannelRTCStore2;
let dependencyMap;

let closure_14;
let closure_15;
let closure_16;
let closure_21;
let closure_22;
let map1;
let tmp;
const useSearchContext = tmp(12486);
const View = react_native.View;
const NO_PARTICIPANTS = ChannelRTCStore2.NO_PARTICIPANTS;
let closure_12 = ChannelDetailsStore.setIsChannelDetailsSearchActive;
({ AnalyticEvents: map1, AnalyticsSections: closure_14, ChannelTypes: closure_15, ME: closure_16 } = Constants);
const ParticipantTypes = CallConstants.ParticipantTypes;
const CHANGELOG_URL = ChangelogConstants.CHANGELOG_URL;
let closure_19 = TrackingConstants.SearchEntrypointAnalyticsLocations;
const Features = Constants2.Features;
({ jsx: closure_21, jsxs: closure_22 } = Fragment);
const tmp4 = native.AVATAR_SIZE_MAP[native.AvatarSizes.XSMALL];
let closure_23 = tmp4;
let obj = { direction: native.CutoutDirection.RIGHT, radius: tmp4 / 2 + 3, inset: -6 };
let closure_25 = createStyles.createStyles(() => {
  obj = { privateChannelButtonsWrapper: { flexDirection: "row", gap: 12, paddingEnd: 1 }, button: { borderRadius: nativeDefault.modules.button.BORDER_RADIUS, minHeight: nativeDefault.space.PX_32, minWidth: nativeDefault.space.PX_32, padding: nativeDefault.space.PX_4, justifyContent: "center", flexDirection: "row", alignItems: "center" }, disabledButton: { opacity: 0.6 }, overflowBadge: size };
  ({ borderRadius: nativeDefault.modules.button.BORDER_RADIUS, minHeight: nativeDefault.space.PX_32, minWidth: nativeDefault.space.PX_32, padding: nativeDefault.space.PX_4, justifyContent: "center", flexDirection: "row", alignItems: "center" });
  size = { backgroundColor: nativeDefault.colors.REDESIGN_BUTTON_TERTIARY_BACKGROUND, borderRadius: nativeDefault.radii.round, width: height, height, justifyContent: "center", alignItems: "center", marginLeft: -6 };
  return obj;
});
const memoResult = react.memo(function PrivateChannelButtons(channelId) {
  let VideoDenyIcon;
  let button;
  let hasUnread;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let mentionCount;
  let obj17;
  let target;
  let tmp34Result;
  let tmp37;
  let tmp46;
  channelId = channelId.channelId;
  const screenIndex = channelId.screenIndex;
  let inappropriateConversationSafetyToolsWarningForChannel;
  let closure_6;
  let closure_7;
  let callParticipants;
  let visibleParticipants;
  let totalParticipantCount;
  let closure_11;
  let application;
  let callback;
  let closure_14;
  let callback2;
  let tmp = closure_25();
  dependencyMap = tmp;
  let tmp2 = channelId;
  let tmp3 = dependencyMap;
  obj = channelId(504);
  const items = [closure_7];
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  let recipientId;
  if (stateFromStores != null) {
    recipientId = stateFromStores.getRecipientId();
  }
  const items1 = [closure_11];
  const items2 = [stateFromStores];
  const tmp2Result = tmp2(504);
  const stateFromStores1 = tmp2Result.useStateFromStores(items1, () => {
    const isInChannelResult = null != stateFromStores && VoiceStateStore.isInChannel(tmp.id);
    return isInChannelResult;
  }, items2);
  const tmp2Result9 = tmp2(12306);
  inappropriateConversationSafetyToolsWarningForChannel = tmp2Result9.useInappropriateConversationSafetyToolsWarningForChannel(channelId);
  let tmp7 = null != inappropriateConversationSafetyToolsWarningForChannel && null != recipientId;
  closure_6 = tmp7;
  const items3 = [visibleParticipants, totalParticipantCount];
  const tmp2Result10 = tmp2(504);
  let stateFromStores2 = tmp2Result10.useStateFromStores(items3, () => {
    let type;
    if (stateFromStores != null) {
      type = stateFromStores.type;
    }
    let tmp2 = type === callback2.DM && null != recipientId;
    if (tmp2) {
      let isBlockedResult = RelationshipStore.isBlocked(recipientId);
      const tmp5 = recipientId;
      if (!isBlockedResult) {
        const user = UserStore.getUser(tmp5);
        let isProvisional;
        if (user != null) {
          isProvisional = user.isProvisional;
        }
        isBlockedResult = true === isProvisional;
      }
      tmp2 = isBlockedResult;
    }
    return tmp2;
  });
  const items4 = [callParticipants];
  const tmp2Result11 = tmp2(504);
  const stateFromStores3 = tmp2Result11.useStateFromStores(items4, () => callParticipants.supports(constants2.VIDEO));
  const VideoGuardExperiment = tmp2(15272).VideoGuardExperiment;
  const videoEnabled = VideoGuardExperiment.useConfig({ location: "PrivateChannelButtons" }).videoEnabled;
  closure_7 = tmp10;
  let id;
  const useIsCallActiveNullable = tmp2(8666).useIsCallActiveNullable;
  tmp2(8666);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const isCallActiveNullable = useIsCallActiveNullable(id);
  const items5 = [inappropriateConversationSafetyToolsWarningForChannel];
  const tmp2Result13 = tmp2(504);
  callParticipants = tmp2Result13.useStateFromStoresObject(items5, () => {
    let num;
    let participants;
    let isMultiUserDMResult;
    if (stateFromStores != null) {
      isMultiUserDMResult = obj.isMultiUserDM();
    }
    if (true === isMultiUserDMResult) {
      participants = ChannelRTCStore.getParticipants(obj.id);
    } else {
      participants = NO_PARTICIPANTS;
    }
    let isMultiUserDMResult1;
    const obj2 = { callParticipants: participants, participantsVersion: num };
    if (stateFromStores != null) {
      isMultiUserDMResult1 = obj.isMultiUserDM();
    }
    num = -1;
    if (true === isMultiUserDMResult1) {
      num = ChannelRTCStore.getParticipantsVersion(obj.id);
    }
    return obj2;
  }).callParticipants;
  const items6 = [callParticipants];
  const memo = stateFromStores.useMemo(() => {
    const found = callParticipants.filter((type) => type.type === constants.USER);
    obj = { visibleParticipants: found.slice(0, 5), totalParticipantCount: found.length };
    return obj;
  }, items6);
  visibleParticipants = memo.visibleParticipants;
  totalParticipantCount = memo.totalParticipantCount;
  let isMultiUserDMResult;
  if (stateFromStores != null) {
    isMultiUserDMResult = stateFromStores.isMultiUserDM();
  }
  let tmp16 = isMultiUserDMResult;
  if (tmp16) {
    let num = 0;
    tmp16 = callParticipants.length > 0;
  }
  closure_11 = tmp16;
  let obj2 = { context: { type: "channel", channel: stateFromStores } };
  const tmp18 = screenIndex(15273)(obj2);
  application = tmp18.application;
  const isAppDM = tmp18.isAppDM;
  const tmp2Result14 = tmp2(7908);
  const dMAppChannelApplicationId = tmp2Result14.useDMAppChannelApplicationId(stateFromStores);
  let id1;
  const useIsDMAppChannelOpen = tmp2(7908).useIsDMAppChannelOpen;
  tmp2(7908);
  if (stateFromStores != null) {
    id1 = stateFromStores.id;
  }
  const tmp22 = null != dMAppChannelApplicationId && useIsDMAppChannelOpen(id1);
  let tmp23 = tmp22;
  if (tmp23) {
    tmp23 = "channel-secondary-view-chat" !== screenIndex;
  }
  let tmp25 = null;
  const useChannelChatUnread = tmp2(9307).useChannelChatUnread;
  tmp2(9307);
  if (tmp23) {
    tmp25 = channelId;
  }
  const channelChatUnread = useChannelChatUnread(tmp25);
  const items7 = [stateFromStores];
  ({ hasUnread, mentionCount } = channelChatUnread);
  callback = obj8.useCallback(() => {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = false;
    }
    if (null != stateFromStores) {
      if (stateFromStores.isPrivate()) {
        const obj2 = getPrivateChannelCallDefault(stateFromStores, flag);
        if (obj2.inCall) {
          obj2.onPress();
        } else {
          const obj3 = ConfirmStartCall;
          obj3.confirmStartCall(obj2.onPress);
        }
      }
    }
  }, items7);
  const items8 = [callback];
  closure_14 = obj8.useCallback(() => {
    callback(false);
  }, items8);
  const items9 = [callback, tmp10];
  const items10 = [stateFromStores, channelId, screenIndex];
  const callback1 = obj8.useCallback(() => {
    let intl;
    const tmp = closure_7;
    if (tmp) {
      const openAlert = useAlertStore.openAlert;
      useAlertStore;
      const VOICE_PANEL_VIDEO_GUARD_ERROR_KEY = VoicePanelVideoGuardErrorAlert.VOICE_PANEL_VIDEO_GUARD_ERROR_KEY;
      obj = { title: intl.string(intl8.t["8jSzSe"]) };
      const tmp9 = VoicePanelVideoGuardErrorAlertDefault;
      intl = intl8.intl;
      openAlert(VOICE_PANEL_VIDEO_GUARD_ERROR_KEY, closure_21(tmp9, obj));
    } else {
      callback(true);
    }
  }, items9);
  callback2 = obj8.useCallback(() => {
    obj = ChannelHeader;
    const result = obj.navigateToChannelDetails(channelId, screenIndex, "private-channel-search-button");
    application(channelId, true, "action");
    const tmp3 = channelId;
    if (null != stateFromStores) {
      const guildId = obj2.getGuildId();
      const isThreadResult = stateFromStores.isThread();
      const tmpResult = useSearchContext;
      const channelDetailsSearchContext = tmpResult.getChannelDetailsSearchContext(tmp3, guildId, isThreadResult);
      const obj3 = { searchContext: channelDetailsSearchContext, searchLocation: constants.INDIVIDUAL_DM };
      const obj4 = TrackingDefault;
      obj4.trackSearchOpened(obj3);
    }
  }, items10);
  const items11 = [recipientId, stateFromStores, application];
  const items12 = [tmp7, tmp.button, callback2, channelId, recipientId, , ];
  let id2;
  const callback3 = obj8.useCallback(() => {
    let tmp2 = null != recipientId;
    const tmp = recipientId;
    if (tmp2) {
      tmp2 = null != stateFromStores;
    }
    if (tmp2) {
      tmp2 = null != application;
    }
    if (tmp2) {
      const obj2 = { settings_type: "user", destination_pane: closure_14.SETTINGS_APP_DMS_MENU, source_page: "app_dm_settings", application_id: application.id };
      obj = AppAnalyticsUtilsDefault;
      obj.trackWithMetadata(map1.SETTINGS_PANE_VIEWED, obj2);
      const obj4 = { userId: tmp, channel: stateFromStores, application };
      const obj3 = ActionSheetActionCreatorsDefault;
      obj3.openLazy(asyncRequire(15299, dependencyMap.paths), "AppDMOptionsBottomSheet", obj4);
    }
  }, items11);
  const useMemo = obj8.useMemo;
  if (inappropriateConversationSafetyToolsWarningForChannel != null) {
    id2 = inappropriateConversationSafetyToolsWarningForChannel.id;
  }
  items12[5] = id2;
  let type;
  if (inappropriateConversationSafetyToolsWarningForChannel != null) {
    type = inappropriateConversationSafetyToolsWarningForChannel.type;
  }
  items12[6] = type;
  const memo1 = useMemo(() => {
    let intl;
    let tmpResult;
    if (closure_6) {
      const obj3 = { channelId, recipientId, warningId: null, warningType: null };
      ({ id: obj2.warningId, type: obj2.warningType } = inappropriateConversationSafetyToolsWarningForChannel);
      tmpResult = tmp(tmp2(15301).SafetyToolsButton, obj3);
    } else {
      obj = { style: button.button, onPress: callback2, accessibilityLabel: intl.string(intl8.t["5h0QOP"]), accessibilityRole: "button", children: closure_21(MagnifyingGlassIcon.MagnifyingGlassIcon, { size: "sm" }) };
      const PressableOpacity = tmp2(7032).PressableOpacity;
      intl = intl8.intl;
      tmpResult = tmp(PressableOpacity, obj);
    }
    return tmpResult;
  }, items12);
  if (screenIndex(8158)(channelId)) {
    let obj3 = {
      style: tmp.button,
      onPress: function handleChangelog() {
          obj = screenIndex(button[41]);
          obj.openURL(target);
          const obj2 = screenIndex(button[42]);
          const obj3 = { cta_type: "channel_header", target };
          obj2.track(callback.CHANGE_LOG_CTA_CLICKED, obj3);
        },
      accessibilityLabel: intl7.string(tmp2(1114).t["+KSnWX"]),
      children: closure_21(tmp2(15302).WindowLaunchIcon, { size: "sm" })
    };
    const PressableOpacity7 = tmp2(7032).PressableOpacity;
    intl7 = tmp2(1114).intl;
    tmp34Result = closure_21(PressableOpacity7, obj3);
  } else if (isAppDM) {
    let tmp49Result2 = null;
    if (null != application) {
      let obj4 = { style: tmp.privateChannelButtonsWrapper, children: items13 };
      let tmp51 = null;
      const tmp50 = recipientId;
      if (null != dMAppChannelApplicationId) {
        tmp51 = null;
        if (!tmp22) {
          const obj5 = {
            style: tmp.button,
            onPress() {
                      obj = conjureDMAppChannel;
                      return obj.openDMAppChannel(channelId);
                    },
            accessibilityLabel: intl3.string(screenIndex(4499).qpnmTJ),
            accessibilityRole: "button",
            children: closure_21(tmp2(6997).AppsIcon, { size: "sm" })
          };
          const PressableOpacity3 = tmp2(7032).PressableOpacity;
          intl3 = tmp2(1114).intl;
          tmp51 = closure_21(PressableOpacity3, obj5);
        }
      }
      items13 = [tmp51, , , ];
      let tmp49Result = null;
      if (tmp23) {
        let tmp54Result;
        const obj6 = {
          style: tmp.button,
          onPress() {
                  return openChannelSecondaryViewChatDefault(authStore3, channelId);
                },
          accessibilityLabel: intl4.string(tmp2(1114).t.kkKapG),
          accessibilityRole: "button",
          children: items14
        };
        const PressableOpacity4 = tmp2(7032).PressableOpacity;
        intl4 = tmp2(1114).intl;
        items14 = [closure_21(tmp2(6962).ChatIcon, { size: "sm" }), ];
        const tmp54 = closure_21;
        if (hasUnread) {
          tmp54Result = tmp54(tmp2(15258).ButtonBadge, { badgePosition: "right" });
        } else {
          tmp54Result = null;
        }
        items14[1] = tmp54Result;
        tmp49Result = tmp49(PressableOpacity4, obj6);
      }
      items13[1] = tmp49Result;
      const obj7 = { style: tmp.button, onPress: callback2, accessibilityLabel: intl5.string(tmp2(1114).t["5h0QOP"]), accessibilityRole: "button", children: closure_21(tmp2(7588).MagnifyingGlassIcon, { size: "sm" }) };
      const PressableOpacity5 = tmp2(7032).PressableOpacity;
      intl5 = tmp2(1114).intl;
      items13[2] = closure_21(PressableOpacity5, obj7);
      const obj9 = { style: tmp.button, onPress: callback3, accessibilityLabel: intl6.string(tmp2(1114).t["+1H47t"]), accessibilityRole: "button", children: closure_21(tmp2(10947).SettingsIcon, { size: "sm" }) };
      const PressableOpacity6 = tmp2(7032).PressableOpacity;
      intl6 = tmp2(1114).intl;
      items13[3] = closure_21(PressableOpacity6, obj9);
      tmp49Result2 = tmp49(tmp50, obj4);
    }
    tmp34Result = tmp49Result2;
  } else {
    let stringResult;
    let tmp39Result;
    let tmp42;
    const obj10 = { style: tmp.privateChannelButtonsWrapper, children: items18 };
    let PressableOpacity = tmp2(7032).PressableOpacity;
    let intl = tmp2(1114).intl;
    const string = intl.string;
    const t = tmp2(1114).t;
    if (tmp16) {
      stringResult = string(t["0D/6Rz"]);
    } else if (stateFromStores1) {
      stringResult = string(t["4ry6yi"]);
    } else {
      stringResult = string(t.focH1t);
    }
    const obj11 = {
      accessibilityLabel: stringResult,
      accessibilityRole: "button",
      style: items15,
      onPress() {
          const tmp = closure_11;
          if (tmp) {
            if (null != stateFromStores) {
              obj = PrivateChannelCallUtils;
              obj.openChannelCallModal(tmp2);
            }
          }
          closure_14();
        },
      disabled: stateFromStores2,
      children: items16
    };
    items15 = [tmp.button, , ];
    let num2;
    if (tmp16) {
      num2 = 1;
    }
    const obj12 = { borderWidth: num2, borderColor: tmp37 };
    tmp37 = undefined;
    if (tmp16) {
      const unsafe_rawColors = tmp17(575).unsafe_rawColors;
      tmp37 = stateFromStores1 ? unsafe_rawColors.GREEN_360 : unsafe_rawColors.BRAND_400;
    }
    items15[1] = obj12;
    let disabledButton = null;
    if (stateFromStores2) {
      disabledButton = tmp.disabledButton;
    }
    items15[2] = disabledButton;
    if (tmp16) {
      const VoiceNormalIcon = tmp2(6992).VoiceNormalIcon;
      const unsafe_rawColors2 = tmp17(575).unsafe_rawColors;
      const obj13 = { size: "sm", color: stateFromStores1 ? unsafe_rawColors2.GREEN_360 : unsafe_rawColors2.BRAND_400 };
      tmp39Result = tmp39(VoiceNormalIcon, obj13);
      tmp42 = tmp39;
    } else if (stateFromStores1) {
      const obj14 = { size: "sm", color: screenIndex(575).unsafe_rawColors.RED_400 };
      const PhoneHangUpIcon = tmp2(9312).PhoneHangUpIcon;
      tmp39Result = tmp39(PhoneHangUpIcon, obj14);
      tmp42 = tmp39;
    } else {
      let GREEN_360;
      const PhoneCallIcon = tmp2(9310).PhoneCallIcon;
      if (isCallActiveNullable) {
        GREEN_360 = tmp17(575).unsafe_rawColors.GREEN_360;
      }
      const obj15 = { size: "sm", color: GREEN_360 };
      tmp39Result = tmp39(PhoneCallIcon, obj15);
      tmp42 = tmp39;
    }
    items16 = [
      tmp39Result,
      visibleParticipants.map((user, index) => {
          let tmp7;
          const diff = visibleParticipants.length - 1;
          let num = -6;
          const CutoutableAvatarImage = native.CutoutableAvatarImage;
          const tmp2 = closure_21;
          if (0 === index) {
            num = nativeDefault.space.PX_4;
          }
          obj = { style: { marginLeft: num }, user: user.user, guildId: "isArray", size: native.AvatarSizes.XSMALL, cutout: tmp7 };
          if (index !== diff) {
            tmp7 = obj;
          }
          return tmp2(CutoutableAvatarImage, obj, user.id);
        }),

    ];
    let tmp42Result = totalParticipantCount > 5;
    if (tmp42Result) {
      const obj16 = { style: tmp.overflowBadge, children: closure_22(tmp2(5926).Text, obj17) };
      obj17 = { variant: "footnote/semibold", color: "button-outline-primary-text", children: items17 };
      items17 = ["+", totalParticipantCount - 5];
      tmp42Result = tmp42(tmp35, obj16);
    }
    items16[2] = tmp42Result;
    items18 = [closure_22(PressableOpacity, obj11), , ];
    let tmp42Result2 = null;
    if (!isMultiUserDMResult) {
      tmp42Result2 = null;
      if (!stateFromStores1) {
        const items19 = [tmp.button, ];
        let disabledButton1 = null;
        const PressableOpacity2 = tmp2(7032).PressableOpacity;
        if (videoEnabled) {
          if (stateFromStores2) {
            disabledButton1 = tmp.disabledButton;
          } else {
            disabledButton1 = null;
          }
        }
        items19[1] = disabledButton1;
        const obj18 = { style: items19, onPress: callback1, disabled: tmp46, accessibilityLabel: intl2.string(tmp2(1114).t.oCqlGG), accessibilityRole: "button", children: tmp42(VideoDenyIcon, { size: "sm" }) };
        tmp46 = !tmp10;
        if (videoEnabled) {
          if (!stateFromStores2) {
            stateFromStores2 = !stateFromStores3;
          }
          tmp46 = stateFromStores2;
        }
        intl2 = tmp2(1114).intl;
        if (videoEnabled) {
          VideoDenyIcon = tmp2(11421).VideoIcon;
        } else {
          VideoDenyIcon = tmp2(15304).VideoDenyIcon;
        }
        tmp42Result2 = tmp42(PressableOpacity2, obj18);
      }
    }
    items18[1] = tmp42Result2;
    items18[2] = memo1;
    tmp34Result = tmp34(tmp35, obj10);
  }
  return tmp34Result;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/PrivateChannelButtons.tsx");

export default memoResult;
