// Module ID: 18850
// Function ID: 18851
// Name: ForYouItems
// Dependencies: [5, 32, 19, 17, 5243, 2171, 5091, 5113, 1389, 18844, 1071, 5913, 21, 5242, 5762, 575, 5795, 18849, 1113, 1407, 8603, 8449, 11511, 11241, 8244, 504, 8587, 1188, 13648, 18851, 1506, 5986, 6022, 9091, 1258, 14889, 11162, 12043, 5953, 12066, 2125, 5671, 18852, 5978, 18846, 5251, 7705, 18853, 18854, 11, 6865, 1381, 18855, 9092, 15950, 1507, 5066, 9107, 18865, 18866, 18867, 18868, 18869, 18875, 674, 18876, 18877, 1257, 18848, 8872, 11694, 7626, 18878, 2]

// Module 18850 (ForYouItems)
import nativeDefault from "native" /* 575 */;
import _mod674 from "module_674" /* 674 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import Link from "Link" /* 1507 */;
import Text_Text from "Text/Text" /* 5762 */;
import CustomMarkupAll from "CustomMarkup" /* 5795 */;
import PushNotificationConstants from "PushNotificationConstants" /* 5913 */;
import parseURLDefault from "parseURL" /* 5986 */;
import handleSupportedURLDefault from "handleSupportedURL" /* 6022 */;
import NotificationCenterItemsTypes from "NotificationCenterItemsTypes" /* 9091 */;
import ApplicationIconAndNameDefault from "ApplicationIconAndName" /* 13648 */;
import NotificationCenterStoreActions from "NotificationCenterStoreActions" /* 18848 */;
import ForYouMentionPlaceholder from "ForYouMentionPlaceholder" /* 18849 */;
import ForYouReadSectionHeader from "ForYouReadSectionHeader" /* 18865 */;
import ForYouRecentActivitySectionHeader from "ForYouRecentActivitySectionHeader" /* 18866 */;
import ForYouHoistedItemsHeader from "ForYouHoistedItemsHeader" /* 18867 */;
import ForYouSuggestedFriendsSectionHeaderDefault from "ForYouSuggestedFriendsSectionHeader" /* 18868 */;
import ForYouSuggestedFriendRowDefault from "ForYouSuggestedFriendRow" /* 18869 */;
import ForYouShowAllRow from "ForYouShowAllRow" /* 18875 */;
import ForYouUnreadClearedState from "ForYouUnreadClearedState" /* 18876 */;
import ForYouLoadMore from "ForYouLoadMore" /* 18877 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import GuildStore from "GuildStore" /* 5113 */;
import UserStore from "UserStore" /* 1389 */;
import NotificationCenterStore from "NotificationCenterStore" /* 18844 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let c1, c4, navigation;

let StyleSheet;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_21;
let closure_22;
let closure_23;
let metroImportAll;
let metroImportDefault;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj2;
let obj4;
let obj6;
let obj8;
let size;
function ForYouFooter(loading) {
  let tmp = null;
  if (loading.loading) {
    tmp = closure_21(ForYouMentionPlaceholder.ForYouMentionPlaceholder, {});
  }
  return tmp;
}
function Callout(arg0) {
  let acked;
  let compactMode;
  let item;
  let num;
  ({ item, acked, compactMode } = arg0);
  const tmp = closure_30();
  const obj2 = { style: tmp.calloutContainer, pointerEvents: "none", children: items };
  const obj = CustomMarkupAll;
  const obj3 = { style: tmp.messagePreviewBarV2 };
  const parser = obj.getParser(closure_27());
  items = [closure_21(metroImportDefault, obj3), ];
  const obj4 = { style: acked ? tmp.calloutTextAcked : tmp.calloutTextNotAcked, variant: "heading-sm/medium", lineClamp: num, children: parser(item.callout) };
  num = 10;
  const Text = Text_Text.Text;
  const tmp3 = authStore5;
  const tmp4 = metroImportDefault;
  const tmp5 = closure_21;
  if (compactMode) {
    num = 3;
  }
  items[1] = tmp5(Text, obj4);
  return tmp3(tmp4, obj2);
}
function ForYouMessagePreviewV2(item) {
  let ATTACHMENT;
  let Icon;
  let compactMode;
  let id;
  let items3;
  let items5;
  let items6;
  let num3;
  let obj8;
  let result;
  let roleStyle;
  item = item.item;
  const acked = item.acked;
  let guild_id;
  let message_channel_id;
  ({ compactMode, roleStyle } = item);
  const tmp = closure_30();
  const obj = message_channel_id(5795);
  const notifCenterV2MessagePreviewParser = obj.getNotifCenterV2MessagePreviewParser(closure_28(), closure_29, roleStyle);
  const intl = item(1113).intl;
  const stringResult = intl.string(item(1113).t.BOi07B);
  let message = item.message;
  let num;
  const hasFlag = item(1407).hasFlag;
  item(1407);
  if (message != null) {
    num = message.flags;
  }
  if (num == null) {
    num = 0;
  }
  let message2 = item.message;
  let type;
  const hasFlagResult = hasFlag(num, constants2.IS_VOICE_MESSAGE);
  const tmp7 = constants2;
  if (message2 != null) {
    type = message2.type;
  }
  const message3 = item.message;
  let attachments;
  const POLL_RESULT = constants3.POLL_RESULT;
  if (message3 != null) {
    attachments = message3.attachments;
  }
  if (attachments == null) {
    attachments = [];
  }
  const message4 = item.message;
  let stickers;
  const length = attachments.length;
  if (message4 != null) {
    stickers = message4.stickers;
  }
  if (stickers == null) {
    stickers = [];
  }
  const message5 = item.message;
  let embeds1;
  const length2 = stickers.length;
  if (message5 != null) {
    embeds1 = message5.embeds;
  }
  if (embeds1 == null) {
    embeds1 = [];
  }
  const message6 = item.message;
  const length3 = embeds1.length;
  if (message6 != null) {
    const interaction = message6.interaction;
  }
  if (type === POLL_RESULT) {
    const message8 = item.message;
    let first;
    if (message8 != null) {
      const embeds = message8.embeds;
      if (embeds != null) {
        first = embeds[0];
      }
    }
    const tmp19 = guild_id(8603)(first);
    result = stringResult;
    if (null != tmp19) {
      const tmp4Result = item(8449);
      result = tmp4Result.formatPollResultNotificationCenterText(tmp19);
    }
  } else if (length2 > 0) {
    const intl6 = tmp4(1113).intl;
    result = intl6.string(tmp4(1113).t["7K5Lma"]);
    ATTACHMENT = constants4.STICKER;
  } else if (tmp10) {
    const intl5 = tmp4(1113).intl;
    result = intl5.string(tmp4(1113).t["2v7kfl"]);
  } else if (hasFlagResult) {
    const intl4 = tmp4(1113).intl;
    result = intl4.string(tmp4(1113).t["6bhHrc"]);
    ATTACHMENT = constants4.VOICE_MESSAGE;
  } else {
    const message7 = item.message;
    let num2;
    const hasFlag2 = item(1407).hasFlag;
    item(1407);
    if (message7 != null) {
      num2 = message7.flags;
    }
    if (num2 == null) {
      num2 = 0;
    }
    if (hasFlag2(num2, tmp7.IS_COMPONENTS_V2)) {
      const intl3 = tmp4(1113).intl;
      result = intl3.string(tmp4(1113).t.Xxm5i3);
    } else {
      result = stringResult;
      const tmp12 = length > 0 || length3 > 0;
      if (tmp12) {
        const intl2 = tmp4(1113).intl;
        result = intl2.string(tmp4(1113).t.JAKsM8);
        ATTACHMENT = constants4.ATTACHMENT;
      }
    }
  }
  const message9 = item.message;
  let content;
  if (message9 != null) {
    content = message9.content;
  }
  if (null != content && "" !== content) {
    result = content;
  }
  guild_id = item.guild_id;
  message_channel_id = item.message_channel_id;
  const message_id = item.message_id;
  items = [GuildStore];
  const tmp4Result7 = item(504);
  const stateFromStores = tmp4Result7.useStateFromStores(items, () => GuildStore.getGuild(guild_id));
  const items1 = [ChannelStore];
  const tmp4Result8 = item(504);
  const stateFromStores1 = tmp4Result8.useStateFromStores(items1, () => ChannelStore.getChannel(message_channel_id));
  const items2 = [UserStore];
  const tmp4Result9 = item(504);
  const stateFromStoresArray = tmp4Result9.useStateFromStoresArray(items2, () => {
    let user;
    const message = item.message;
    let id;
    const getUser = UserStore.getUser;
    const tmp3 = item;
    if (message != null) {
      id = message.author.id;
    }
    items = [getUser(id)];
    const message2 = tmp3.message;
    let mapped;
    if (message2 != null) {
      const mentions = message2.mentions;
      if (mentions != null) {
        mapped = mentions.map((item) => user.getUser(item));
      }
    }
    if (mapped == null) {
      mapped = [];
    }
    HermesBuiltin.arraySpread(items, mapped, 1);
    return items;
  });
  const obj2 = { style: tmp.messagePreviewContainerV2, pointerEvents: "none", children: items3 };
  items3 = [, ];
  const obj3 = { style: tmp.messagePreviewBarV2 };
  items3[0] = closure_21(closure_7, obj3);
  const items4 = [acked ? tmp.messagePreviewTextV2Acked : tmp.messagePreviewTextV2NotAcked, ];
  let prop;
  const Text = tmp4(5762).Text;
  if (!(null != content && "" !== content)) {
    prop = tmp.messagePreviewSystemTextV2;
  }
  const obj4 = { style: items4, variant: "heading-sm/medium", lineClamp: num3, children: items5 };
  items4[1] = prop;
  num3 = 10;
  if (compactMode) {
    num3 = 3;
  }
  const message10 = item.message;
  const obj5 = { content: result, guildId: guild_id, channelId: message_channel_id, messageId: message_id, authorId: id };
  id = undefined;
  const renderMessageContentMarkup = item(8587).renderMessageContentMarkup;
  item(8587);
  if (message10 != null) {
    id = message10.author.id;
  }
  let str2 = "text-default";
  if (acked) {
    str2 = "text-muted";
  }
  items5 = [renderMessageContentMarkup(notifCenterV2MessagePreviewParser, obj5, { textColor: str2 }), ];
  let tmp25Result = null != ATTACHMENT;
  if (tmp25Result) {
    let tmp34;
    const obj6 = { style: tmp.messagePreviewIconV2Container, children: closure_21(Icon, obj8) };
    Icon = tmp4(1188).Icon;
    const tmp32 = closure_23;
    if (constants4.ATTACHMENT === ATTACHMENT) {
      tmp34 = guild_id(11511);
    } else if (constants4.STICKER === ATTACHMENT) {
      tmp34 = guild_id(11241);
    } else {
      tmp34 = null;
      if (constants4.VOICE_MESSAGE === ATTACHMENT) {
        tmp34 = guild_id(8244);
      }
    }
    const obj7 = { children: items6 };
    obj8 = { source: tmp34, size: item(1188).IconSizes.SMALL, style: tmp.messagePreviewIconV2 };
    items6 = ["\u2060", closure_21(closure_7, obj6)];
    tmp25Result = tmp25(tmp32, obj7);
  }
  items5[1] = tmp25Result;
  items3[1] = closure_22(Text, obj4);
  return closure_22(closure_7, obj2);
}
function ApplicationName(applicationId) {
  let tmp5;
  applicationId = applicationId.applicationId;
  const textVariant = applicationId.textVariant;
  items = [ApplicationStore];
  const obj = applicationId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStore.getApplication(applicationId));
  if (null == stateFromStores) {
    tmp5 = closure_21(closure_7, {});
  } else {
    const obj2 = { application: stateFromStores, textVariant, iconSize: 16 };
    tmp5 = closure_21(ApplicationIconAndNameDefault, obj2, stateFromStores.id);
  }
  return tmp5;
}
function ScrollToTopRef(scrollRef) {
  scrollRef = scrollRef.scrollRef;
  const obj = {
    scrollToTop() {
      const current = scrollRef.current;
      let scrollToTopResult;
      if (current != null) {
        scrollToTopResult = current.scrollToTop();
      }
      return scrollToTopResult;
    }
  };
  const ref = react.useRef(obj);
  const obj2 = Link;
  const scrollToTop = obj2.useScrollToTop(ref);
  return null;
}
function extractKey(id) {
  return id.id;
}
({ View: metroImportDefault, RefreshControl: metroImportAll, StyleSheet } = react_native);
({ AnalyticEvents: closure_15, MessageFlags: closure_16, AnalyticsLocations: closure_17, MessageTypes: closure_18, EMPTY_STRING_SNOWFLAKE_ID: closure_19 } = Constants);
const NotificationTypes = PushNotificationConstants.NotificationTypes;
({ jsx: closure_21, jsxs: closure_22, Fragment: closure_23 } = Fragment);
const viewabilityConfig = { waitForInteraction: false, viewAreaCoveragePercentThreshold: 100, minimumViewTime: 1000 };
let createStyles = createStyles_mod;
let obj = { strong: obj2 };
obj2 = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
createStyles = createStyles.createStyles;
const merged = Object.assign(Text_Text.TextStyleSheet["body-md/medium"]);
let closure_25 = createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { strong: obj4 };
obj4 = { color: nativeDefault.colors.TEXT_MUTED };
const createStyles2 = createStyles.createStyles;
const merged1 = Object.assign(Text_Text.TextStyleSheet["body-md/medium"]);
let closure_26 = createStyles2(obj3);
createStyles = createStyles_mod;
let obj5 = { mention: obj6 };
obj6 = { color: nativeDefault.colors.MENTION_FOREGROUND, backgroundColor: nativeDefault.colors.MENTION_BACKGROUND };
let closure_27 = createStyles.createStyles(obj5);
createStyles = createStyles_mod;
let obj7 = { mention: obj8 };
obj8 = { color: nativeDefault.colors.MENTION_FOREGROUND, backgroundColor: "transparent" };
let closure_28 = createStyles.createStyles(obj7);
let closure_29 = { channelMentionText: "heading-sm/medium" };
createStyles = createStyles_mod;
let obj9 = { container: { flex: 1 }, row: obj10, rowCompact: { paddingVertical: 6 }, rowActive: obj11, col: { flexDirection: "column", flex: 1 }, unreadIndicatorV2: size, unreadIndicatorCompactV2: { top: 18 }, rowTextV2: { flexDirection: "row", justifyContent: "space-between" }, rowBody: { lineHeight: 20 }, rowBodyV2: { marginRight: 30 }, rowBodyAcked: obj12, rowTime: { lineHeight: 20 }, rowTimeV2: { marginLeft: -24 }, itemV2: { alignItems: "flex-start", marginRight: 4, marginLeft: 8 }, calloutContainer: { marginTop: 4, flexDirection: "row", marginRight: 16 }, calloutTextAcked: obj13, calloutTextNotAcked: obj14, messagePreviewContainerV2: { marginTop: 4, flexDirection: "row", marginRight: 16 }, messagePreviewBarV2: obj15, messagePreviewIconV2Container: { paddingTop: 4 }, messagePreviewIconV2: obj16, messagePreviewTextV2Acked: obj17, messagePreviewTextV2NotAcked: { color: nativeDefault.colors.TEXT_DEFAULT }, messagePreviewSystemTextV2: { fontStyle: "italic", fontWeight: "normal" }, refreshSpinner: { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT }, forYouDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, marginTop: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_8 }, friendRequestNoteContainer: { marginTop: 4, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE } };
obj10 = { marginHorizontal: 4, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 4, borderRadius: nativeDefault.radii.lg, flexDirection: "row", justifyContent: "space-between" };
const createStyles3 = createStyles.createStyles;
obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
size = { top: 28, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, height: 8, width: 8, borderRadius: nativeDefault.radii.xs, position: "absolute", left: 4 };
obj12 = { color: nativeDefault.colors.TEXT_MUTED };
obj13 = { color: nativeDefault.colors.TEXT_MUTED };
obj14 = { color: nativeDefault.colors.TEXT_DEFAULT };
obj15 = { marginRight: 8, borderLeftColor: nativeDefault.colors.BORDER_SUBTLE, borderLeftWidth: 3, borderRadius: 2, height: "auto" };
obj16 = { marginLeft: 4, tintColor: nativeDefault.colors.TEXT_SUBTLE };
obj17 = { color: nativeDefault.colors.TEXT_MUTED };
({ color: nativeDefault.colors.TEXT_DEFAULT });
({ color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT });
({ borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, marginTop: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_8 });
({ marginTop: 4, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE });
let closure_30 = createStyles3(obj9);
const constants4 = { STICKER: "sticker", VOICE_MESSAGE: "voice_message", ATTACHMENT: "attachment" };
let items = [{ name: "activate" }];
let closure_37 = react.memo(function ForYouRowWrapped(item) {
  let accessibilityActions;
  let ackedBeforeId;
  let actionButtons;
  let compactMode;
  let forceHoistItem;
  let id;
  let isForceHoisted;
  let isSoftAcked;
  let items3;
  let items5;
  let items6;
  let items7;
  let items9;
  let obj11;
  let onAccessibilityAction;
  let onSoftAckItem;
  let roleStyle;
  let str;
  let str3;
  let str5;
  let tmp10;
  let tmp11;
  let tmp29;
  let tmp2Result10;
  let tmp2Result9;
  let tmp30;
  let tmp31;
  let tmp32;
  item = item.item;
  const rowIndex = item.rowIndex;
  ({ isSoftAcked, onSoftAckItem } = item);
  ({ forceHoistItem, isForceHoisted, compactMode } = item);
  let notificationCenterItemAcked;
  navigation = undefined;
  let callback;
  let str2;
  ({ ackedBeforeId, roleStyle } = item);
  let tmp = closure_30();
  const tmp2 = item;
  let tmp3 = notificationCenterItemAcked;
  let obj = item(notificationCenterItemAcked[29]);
  notificationCenterItemAcked = obj.useNotificationCenterItemAcked(item, ackedBeforeId);
  if (!isSoftAcked) {
    isSoftAcked = notificationCenterItemAcked;
  }
  let tmp2Result = tmp2(tmp3[30]);
  navigation = tmp2Result.useNavigation();
  items = [item];
  callback = str2.useCallback(() => {
    if (null != item.deeplink) {
      const obj = { payload: parseURLDefault(tmp.deeplink).payload, safe: true, navigationReplace: false, userProfileNavigationReplace: false };
      handleSupportedURLDefault(obj);
    }
  }, items);
  const items1 = [notificationCenterItemAcked, item, callback, rowIndex, onSoftAckItem, navigation];
  const callback1 = str2.useCallback(() => {
    if (!notificationCenterItemAcked) {
      onSoftAckItem(item);
    }
    if (item.type === NotificationCenterItemsTypes.NotificationCenterLocalItems.FRIEND_REQUESTS_GROUPED) {
      const obj = navigation;
      if (navigation != null) {
        obj.navigate("friends", { screen: "requests" });
      }
    }
    callback();
    const obj2 = AnalyticsUtilsDefault;
    const obj3 = { action_type: NotificationCenterItemsTypes.NotificationCenterActionTypes.CLICKED, notification_center_id: item.id, item_type: item.type, acked: notificationCenterItemAcked, item_index: rowIndex, deeplink: item.deeplink };
    obj2.track(constants.NOTIFICATION_CENTER_ACTION, obj3);
  }, items1);
  const items2 = [item];
  const callback2 = str2.useCallback(() => {
    let closure_0;
    let intl;
    let intl2;
    let intl3;
    let tmp6;
    items = [];
    const tmp3 = notificationCenterItemAcked;
    let tmp = item;
    if (item.type === item(notificationCenterItemAcked[33]).NotificationCenterItems.TRENDING_CONTENT) {
      let obj = {
        label: intl.string(tmp2(tmp3[18]).t["gSMz/x"]),
        icon: rowIndex(tmp3[35]),
        IconComponent: tmp2(tmp3[36]).LightbulbIcon,
        onPress() {
            let intl;
            let tmp19;
            try {
              let str = closure_0.deeplink;
              const tmp = closure_0;
              if (str == null) {
                str = "";
              }
              const match = str.match(/channels\/(\d*)\/(\d*)\/(\d*)\?summaryId=(\d*)/);
              if (null == match) {
                const _Error = Error;
                const _HermesInternal = HermesInternal;
                const self = this;
                const self2 = this;
                const error = new Error("Invalid deeplink: " + tmp.deeplink);
                throw error;
              } else {
                const tmp18 = callback(tmp4, 5);
                [r10046, tmp19] = tmp18;
                const tmp20 = tmp18[2];
                const tmp21 = tmp18[3];
                const tmp22 = tmp18[4];
                const obj2 = item(notificationCenterItemAcked[37]);
                const obj3 = { id: tmp21, channel_id: tmp20 };
                const obj4 = { summary_id: tmp22 };
                const result = obj2.openGuildHighlightNotificationForPush(tmp19, obj3, constants2.TRENDING_CONTENT_PUSH, constants.NOTIFICATION_CENTER, obj4);
              }
            } catch (err) {
              const obj = { text: intl.string(item(notificationCenterItemAcked[18]).t.HO9Lf2) };
              const open = rowIndex(notificationCenterItemAcked[38]).open;
              rowIndex(notificationCenterItemAcked[38]);
              intl = item(notificationCenterItemAcked[18]).intl;
              open("USER_SURVEY_ERROR", obj);
            }
          }
      };
      const push = items.push;
      intl = tmp2(tmp3[18]).intl;
      const tmp4 = rowIndex;
      push(obj);
      tmp6 = rowIndex;
    } else {
      let obj2 = {
        label: intl2.string(tmp2(tmp3[18]).t["08rqg5"]),
        icon: rowIndex(tmp3[35]),
        IconComponent: tmp2(tmp3[36]).LightbulbIcon,
        onPress() {
            let intl;
            try {
              const obj2 = { notificationType: closure_0.type, location: constants.NOTIFICATION_CENTER };
              const tmp5 = item(notificationCenterItemAcked[40])(notificationCenterItemAcked[39], notificationCenterItemAcked.paths);
              const obj = rowIndex(notificationCenterItemAcked[41]);
              obj.openLazy(tmp5, "NotificationSurvey", obj2);
            } catch (err) {
              const obj3 = { text: intl.string(item(notificationCenterItemAcked[18]).t.HO9Lf2) };
              const open = rowIndex(notificationCenterItemAcked[38]).open;
              rowIndex(notificationCenterItemAcked[38]);
              intl = item(notificationCenterItemAcked[18]).intl;
              open("USER_SURVEY_ERROR", obj3);
            }
          }
      };
      const push2 = items.push;
      intl2 = tmp2(tmp3[18]).intl;
      push2(obj2);
      tmp6 = rowIndex;
    }
    if (null == tmp.local_id) {
      let obj3 = {
        label: intl3.string(tmp2(tmp3[18]).t.D8z9ju),
        icon: tmp6(tmp3[42]),
        IconComponent: tmp2(tmp3[43]).TrashIcon,
        onPress() {
            return closure_0(...arguments);
          }
      };
      const unshift = items.unshift;
      intl3 = tmp2(tmp3[18]).intl;
      item = navigation(function*(arg0, value) {
        let intl2;
        let obj3;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c3;
          try {
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                c3 = 1;
                c1 = 2;
                c4 = 1;
                const obj5 = { value: obj3.deleteNotificationCenterItem(tmp), done: false };
                obj3 = tmp(notificationCenterItemAcked[44]);
                return obj5;
              }
            } else {
              if (1 === tmp4) {
                c3 = 0;
                const obj6 = { text: intl2.string(tmp(notificationCenterItemAcked[18]).t.WDxhvB) };
                const open = rowIndex(notificationCenterItemAcked[38]).open;
                const tmp17 = rowIndex(notificationCenterItemAcked[38]);
                intl2 = tmp(notificationCenterItemAcked[18]).intl;
                open("REMOVE_NOTIFICATION_ERROR", obj6);
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                const AccessibilityAnnouncer = tmp(notificationCenterItemAcked[45]).AccessibilityAnnouncer;
                const announce = AccessibilityAnnouncer.announce;
                const intl = tmp(notificationCenterItemAcked[18]).intl;
                announce(intl.string(tmp(notificationCenterItemAcked[18]).t["4ZT33b"]));
                c3 = 0;
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp26) {
            let closure_2 = tmp26;
            if (0 === c3) {
              c4 = 3;
              throw tmp26;
            } else {
              c1 = 1;
            }
          }
        }
      });
      unshift(obj3);
    }
    const tmp2Result = item(tmp3[46]);
    let result = tmp2Result.showSimpleActionSheet({ key: "ForYouItemLongPress", options: items, hasIcons: true });
  }, items2);
  [tmp10, tmp11] = callback(str2.useState(undefined), 2);
  const tmp9 = callback(str2.useState(undefined), 2);
  const tmp2Result6 = tmp2(tmp3[47]);
  const itemActionButtonPropsV2 = tmp2Result6.useItemActionButtonPropsV2(item, callback, navigation, forceHoistItem, isForceHoisted, onSoftAckItem, tmp11, compactMode, isSoftAcked);
  const actionsNode = itemActionButtonPropsV2.actionsNode;
  ({ actionButtons, accessibilityActions, onAccessibilityAction } = itemActionButtonPropsV2);
  let obj4 = onSoftAckItem(tmp3[16]);
  const parserWithoutLinks = obj4.getParserWithoutLinks(closure_26());
  let obj5 = onSoftAckItem(tmp3[16]);
  const parserWithoutLinks1 = obj5.getParserWithoutLinks(closure_25());
  const tmp15 = item.type === tmp2(tmp3[33]).NotificationCenterItems.FRIEND_REQUEST_ACCEPTED || item.type === tmp2(tmp3[33]).NotificationCenterItems.GAME_FRIEND_REQUEST_ACCEPTED || item.type === tmp2(tmp3[33]).NotificationCenterItems.REFERRAL_PROGRAM_ENTRYPOINT_REMINDER;
  if (notificationCenterItemAcked) {
    notificationCenterItemAcked = !tmp15;
  }
  let tmp18Result = null;
  if (!notificationCenterItemAcked) {
    let tmp18 = closure_21;
    let obj2 = { "aria-hidden": !tmp16, accessibilityLabel: str, item, rowIndex, onSoftAckItem, actionButtons, actionsNode, compactMode };
    str = "";
    const ForYouItemActionButtons = tmp2(tmp3[47]).ForYouItemActionButtons;
    tmp18Result = tmp18(ForYouItemActionButtons, obj2);
  }
  str2 = "body-md/semibold";
  if (isSoftAcked) {
    str2 = "body-md/medium";
  }
  if (tmp10 == null) {
    const tmp19 = rowIndex;
    let obj3 = {
      item,
      renderApplication(applicationId) {
          const obj = { applicationId, textVariant: str2 };
          return closure_21(ApplicationName, obj);
        }
    };
    tmp10 = rowIndex(tmp3[48])(obj3);
  }
  let tmp20 = rowIndex;
  const obj8 = rowIndex(tmp3[49]);
  const extractTimestampResult = obj8.extractTimestamp(item.id);
  let tmp22 = closure_22;
  let isAndroidResult = !tmp16;
  const PressableHighlight = tmp2(tmp3[50]).PressableHighlight;
  if (null != actionsNode) {
    const tmp2Result7 = tmp2(tmp3[51]);
    isAndroidResult = tmp2Result7.isAndroid();
  }
  let obj6 = { accessible: isAndroidResult, importantForAccessibility: str3, accessibilityRole: "button", accessibilityActions, onAccessibilityAction, style: items3, onPress: callback1, onAccessibilityTap: callback1, onLongPress: callback2, underlayColor: tmp.rowActive.backgroundColor, children: items5 };
  str3 = "auto";
  if (null != actionsNode) {
    str3 = "no";
  }
  items3 = [tmp.row, compactMode && tmp.rowCompact];
  let tmp25Result = null;
  if (item.enableBadge) {
    tmp25Result = null;
    if (!isSoftAcked) {
      const items4 = [tmp.unreadIndicatorV2, ];
      let unreadIndicatorCompactV2 = compactMode;
      const tmp26 = closure_7;
      const tmp25 = closure_21;
      if (unreadIndicatorCompactV2) {
        unreadIndicatorCompactV2 = tmp.unreadIndicatorCompactV2;
      }
      const obj7 = { style: items4 };
      items4[1] = unreadIndicatorCompactV2;
      tmp25Result = tmp25(tmp26, obj7);
    }
  }
  items5 = [tmp25Result, , ];
  const obj9 = { style: tmp.itemV2, "aria-hidden": null != actionsNode, children: closure_21(tmp2(tmp3[52]).ForYouItemImage, { item, compactMode }) };
  items5[1] = closure_21(closure_7, obj9);
  const obj10 = { style: { flex: 1, flexDirection: "row" }, children: tmp22(closure_7, obj11) };
  const obj12 = { style: tmp.rowTextV2, accessible: null != actionsNode, accessibilityRole: str5, accessibilityActions: tmp29, onAccessibilityAction: tmp30, onAccessibilityTap: tmp31, children: items7 };
  str5 = undefined;
  obj11 = { style: tmp.col, children: items9 };
  if (null != actionsNode) {
    str5 = "button";
  }
  tmp29 = undefined;
  if (null != actionsNode) {
    const tmp2Result8 = tmp2(tmp3[51]);
    if (tmp2Result8.isAndroid()) {
      tmp29 = items;
    }
  }
  tmp30 = undefined;
  if (null != actionsNode) {
    tmp30 = callback1;
  }
  tmp31 = undefined;
  if (null != actionsNode) {
    tmp31 = callback1;
  }
  const obj13 = { variant: str2, style: items6, color: "text-default", children: tmp32 };
  items6 = [, , ];
  ({ rowBody: arr7[0], rowBodyV2: arr7[1] } = tmp);
  let rowBodyAcked = isSoftAcked;
  const Text = tmp2(tmp3[14]).Text;
  if (rowBodyAcked) {
    rowBodyAcked = tmp.rowBodyAcked;
  }
  items6[2] = rowBodyAcked;
  tmp32 = tmp10;
  if (typeof tmp10 === "string") {
    tmp32 = isSoftAcked ? parserWithoutLinks(tmp10) : parserWithoutLinks1(tmp10);
  }
  items7 = [tmp27(Text, obj13), ];
  const items8 = [, , ];
  ({ rowTime: arr9[0], rowTimeV2: arr9[1] } = tmp);
  let rowBodyAcked2 = isSoftAcked;
  const Text2 = tmp2(tmp3[14]).Text;
  if (rowBodyAcked2) {
    rowBodyAcked2 = tmp.rowBodyAcked;
  }
  items8[2] = rowBodyAcked2;
  const obj14 = { variant: "body-xs/medium", style: items8, color: "text-default", accessibilityLabel: tmp2Result9.getRelativeTimestamp(extractTimestampResult, false), children: tmp2Result10.getRelativeTimestamp(extractTimestampResult) };
  tmp2Result9 = tmp2(tmp3[53]);
  tmp2Result10 = tmp2(tmp3[53]);
  items7[1] = closure_21(Text2, obj14);
  items9 = [tmp22(tmp28, obj12), , , , ];
  let tmp27Result = item.type === tmp2(tmp3[33]).NotificationCenterLocalItems.INCOMING_FRIEND_REQUESTS;
  if (tmp27Result) {
    const other_user = item.other_user;
    const obj15 = { styles: tmp.friendRequestNoteContainer, backgroundColor: tmp.friendRequestNoteContainer.backgroundColor, userId: id, analyticsLocation: "Notifications Tab" };
    id = undefined;
    const tmp20Result = tmp20(tmp3[54]);
    if (other_user != null) {
      id = other_user.id;
    }
    if (id == null) {
      id = closure_19;
    }
    tmp27Result = tmp27(tmp20Result, obj15);
  }
  items9[1] = tmp27Result;
  const message = item.message;
  let content;
  if (message != null) {
    content = message.content;
  }
  let tmp27Result3 = null;
  if (null != content) {
    const obj16 = { item, acked: isSoftAcked, compactMode, roleStyle };
    tmp27Result3 = tmp27(ForYouMessagePreviewV2, obj16);
  }
  items9[2] = tmp27Result3;
  let tmp27Result4 = null;
  if (null != item.callout) {
    const obj17 = { item, acked: isSoftAcked, compactMode };
    tmp27Result4 = tmp27(Callout, obj17);
  }
  items9[3] = tmp27Result4;
  items9[4] = closure_21(closure_7, { children: tmp18Result });
  items5[2] = closure_21(closure_7, obj10);
  return tmp22(PressableHighlight, obj6);
});
const memoResult = react.memo(function ForYouItemsWrapped(loadMore) {
  let items8;
  let loadingMore;
  let nestedInLaunchPad;
  let obj7;
  let onLayout;
  let onScroll;
  let ref;
  let shouldScrollToTop;
  loadMore = loadMore.loadMore;
  ({ nestedInLaunchPad, shouldScrollToTop } = loadMore);
  const isSoftAcked = loadMore.isSoftAcked;
  const onSoftAckItem = loadMore.onSoftAckItem;
  const forceHoistItem = loadMore.forceHoistItem;
  const isForceHoisted = loadMore.isForceHoisted;
  const suggestedFriendAdded = loadMore.suggestedFriendAdded;
  const onAddSuggestionAnimationFinish = loadMore.onAddSuggestionAnimationFinish;
  let flag = loadMore.panelVariant;
  ({ items, onScroll, loadingMore } = loadMore);
  if (flag === undefined) {
    flag = false;
  }
  let onPressLoad;
  let chatDockHeight;
  let tmp = closure_30();
  let closure_9 = tmp;
  const NotificationCenterAckedBeforeId = loadMore(onSoftAckItem[56]).NotificationCenterAckedBeforeId;
  const setting = NotificationCenterAckedBeforeId.useSetting();
  let obj = loadMore(onSoftAckItem[25]);
  const items1 = [closure_9];
  const stateFromStores = obj.useStateFromStores(items1, () => closure_9.roleStyle);
  let obj2 = loadMore(onSoftAckItem[25]);
  const items2 = [onPressLoad];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => callback.isRefreshing());
  const ChannelListLayoutSetting = loadMore(onSoftAckItem[56]).ChannelListLayoutSetting;
  const setting1 = ChannelListLayoutSetting.useSetting();
  const tmp8 = setting1 === loadMore(onSoftAckItem[57]).ChannelListLayoutTypes.COMPACT;
  const compactMode = tmp8;
  let obj3 = suggestedFriendAdded;
  const items3 = [loadMore];
  onPressLoad = suggestedFriendAdded.useCallback(() => {
    loadMore(true);
  }, items3);
  const items4 = [tmp.forYouDivider, suggestedFriendAdded, onAddSuggestionAnimationFinish, stateFromStores, setting, isSoftAcked, onSoftAckItem, forceHoistItem, isForceHoisted, tmp8, onPressLoad, flag];
  const callback1 = suggestedFriendAdded.useCallback((item) => {
    let obj7;
    item = item.item;
    switch (item.kind) {
      case "read-section-header":
      {
        return closure_21(ForYouReadSectionHeader.ForYouReadSectionHeader, {});
      }
      case "recent-activity-section-header":
      {
        return closure_21(ForYouRecentActivitySectionHeader.ForYouRecentActivitySectionHeader, {});
      }
      case "hoisted-items-header":
      {
        return closure_21(ForYouHoistedItemsHeader.ForYouHoistedItemsHeader, {});
      }
      case "suggested-friends-header":
      {
        const obj2 = { showDivider: item.showDivider };
        return closure_21(ForYouSuggestedFriendsSectionHeaderDefault, obj2);
      }
      case "suggested-friends-row":
      {
        const obj3 = { suggestedFriend: item.suggestedFriend, onAddSuggestion: suggestedFriendAdded, onAddSuggestionAnimationFinish, panelVariant: flag };
        return closure_21(ForYouSuggestedFriendRowDefault, obj3);
      }
      case "suggested-friends-show-all-row":
      {
        const obj4 = { suggestedFriends: item.suggestedFriends, panelVariant: flag };
        return closure_21(ForYouShowAllRow.ForYouSuggestedFriendShowAllRow, obj4);
      }
      case "for-you-divider":
      {
        const obj5 = { style: closure_9.forYouDivider };
        return closure_21(metroImportDefault, obj5);
      }
      case "notification-center-item":
      {
        const obj6 = { children: closure_21(closure_37, obj7, "" + item.id + "-" + stateFromStores) };
        obj7 = { item, ackedBeforeId: setting, isSoftAcked: isSoftAcked(item.id), onSoftAckItem, forceHoistItem, isForceHoisted, rowIndex: tmp, compactMode, roleStyle: stateFromStores };
        const ErrorBoundary = _mod674.ErrorBoundary;
        const _HermesInternal = HermesInternal;
        return closure_21(ErrorBoundary, obj6);
      }
      case "mentions-placeholder":
      {
        return closure_21(ForYouMentionPlaceholder.ForYouMentionPlaceholder, {});
      }
      case "unread-cleared-placeholder":
      {
        return closure_21(ForYouUnreadClearedState.ForYouUnreadClearedState, {});
      }
      case "load-more":
      {
        const obj = { onPressLoad };
        return closure_21(ForYouLoadMore.ForYouLoadMore, obj);
      }
      default:
      {
        const obj8 = GlobalUtils;
        obj8.assertNever(item);
        break;
      }
    }
  }, items4);
  const ref1 = suggestedFriendAdded.useRef(null);
  const items5 = [shouldScrollToTop];
  const effect = suggestedFriendAdded.useEffect(() => {
    const tmp = shouldScrollToTop;
    if (tmp) {
      const current = ref1.current;
      if (current != null) {
        current.scrollToOffset({ animated: false, offset: 0 });
      }
    }
  }, items5);
  const items6 = [stateFromStores1];
  const callback2 = suggestedFriendAdded.useCallback(() => {
    const tmp = stateFromStores1;
    if (!tmp) {
      const obj = NotificationCenterStoreActions;
      obj.refreshNotifications();
    }
  }, items6);
  const tmp14 = shouldScrollToTop(onSoftAckItem[69])();
  const height = tmp14.height;
  let num = 0;
  ({ ref, onLayout } = tmp14);
  if (undefined !== height) {
    num = height;
  }
  const tmp2Result = loadMore(onSoftAckItem[70]);
  chatDockHeight = tmp2Result.useChatDockHeight();
  const items7 = [chatDockHeight];
  let obj4 = { style: tmp.container, ref, onLayout, children: items8 };
  let tmp19 = !nestedInLaunchPad;
  const memo = obj3.useMemo(() => ({ paddingBottom: chatDockHeight }), items7);
  const tmp17 = closure_22;
  const tmp18 = onAddSuggestionAnimationFinish;
  if (!nestedInLaunchPad) {
    let obj5 = { scrollRef: ref1 };
    tmp19 = closure_21(ScrollToTopRef, obj5);
  }
  items8 = [tmp19, ];
  let obj6 = { ref: ref1, data: items, ListEmptyComponent: closure_21(tmp2(tmp3[72]).ForYouEmptyState, { height: num }), onScroll, refreshControl: closure_21(flag, obj7), keyExtractor: extractKey, renderItem: callback1, extraData: setting, onEndReached: loadMore, onEndReachedThreshold: 0.8, ListFooterComponent: closure_21(ForYouFooter, { loading: loadingMore }), viewabilityConfig, contentContainerStyle: memo };
  const FlashList = tmp2(tmp3[71]).FlashList;
  obj7 = { onRefresh: callback2, refreshing: stateFromStores1, tintColor: tmp.refreshSpinner.color };
  items8[1] = closure_21(FlashList, obj6);
  return tmp17(tmp18, obj4);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/notification_center/native/ForYouItems.tsx");

export const ForYouItems = memoResult;
