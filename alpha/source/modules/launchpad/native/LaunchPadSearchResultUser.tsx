// Module ID: 19977
// Function ID: 19978
// Name: LaunchPadSearchResultUser
// Dependencies: [5, 19, 5243, 2196, 5091, 5623, 12466, 6100, 1071, 6101, 21, 5242, 575, 19567, 8012, 5952, 5783, 504, 11, 9092, 19966, 6865, 19568, 19967, 1188, 8898, 19570, 5297, 10942, 9107, 19968, 18675, 17461, 2]

// Module 19977 (LaunchPadSearchResultUser)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import UserUtilsDefault from "UserUtils" /* 5297 */;
import ReadStateConstants from "ReadStateConstants" /* 6101 */;
import useChannelUnreadBadgeState from "useChannelUnreadBadgeState" /* 18675 */;
import getLayoutStylesDefault from "getLayoutStyles" /* 19567 */;
import renderChannelWrapperDefault from "renderChannelWrapper" /* 19568 */;
import renderChannelContentDefault from "renderChannelContent" /* 19570 */;
import renderChannelPressableWrapperDefault from "renderChannelPressableWrapper" /* 19966 */;
import UnreadBadgeDefault from "UnreadBadge" /* 19967 */;
import renderChannelBadgeDefault from "renderChannelBadge" /* 19968 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import PresenceStore from "PresenceStore" /* 5623 */;
import TypingStore from "TypingStore" /* 12466 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6100 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c4, c5, closure_2;

let closure_14;
let closure_15;
let map1;
let obj2;
function UserResult(user) {
  let activities;
  let channel;
  let comparator;
  let isMobileOnline;
  let isVROnline;
  let items4;
  let lastMessage;
  let locale;
  let obj10;
  let tmp14Result;
  let tmp16;
  let tmp17;
  let tmp19;
  let tmp21;
  let tmp2Result6;
  let unread;
  let useReducedMotion;
  user = user.user;
  ({ comparator, channel, lastMessage, unread } = user);
  if (unread === undefined) {
    unread = false;
  }
  let num = user.mentionCount;
  if (num === undefined) {
    num = 0;
  }
  let flag = user.muted;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = user.isTyping;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const tmp = closure_16();
  const tmp3 = dependencyMap;
  const tmp4 = getLayoutStylesDefault();
  let items = [user.id];
  const callback = react.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let closure_1;
    let items;
    let obj3;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            user = tmp4;
            c3 = 1;
            const obj6 = { recipientIds: items };
            items = [user.id];
            c4 = 2;
            c5 = 1;
            const obj7 = { value: obj3.openPrivateChannel(obj6), done: false };
            obj3 = tmp(closure_2[14]);
            return obj7;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            user = closure_2;
            const obj2 = user(closure_2[15]);
            const result = obj2.presentPrivateChannelOpenFailed(user);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp16) {
        closure_2 = tmp16;
        if (0 === c3) {
          c5 = 3;
          throw tmp16;
        } else {
          c4 = 1;
        }
      }
    }
  }), items);
  let obj = user(5783);
  const fontScale = obj.useFontScale();
  let obj2 = user(504);
  const items1 = [LocaleStore];
  const stateFromStores = obj2.useStateFromStores(items1, () => locale.locale);
  let obj3 = user(504);
  const items2 = [AccessibilityStore];
  const stateFromStores1 = obj3.useStateFromStores(items2, () => useReducedMotion.useReducedMotion);
  let obj4 = user(504);
  const items3 = [PresenceStore];
  const stateFromStoresObject = obj4.useStateFromStoresObject(items3, () => {
    const obj = { isMobileOnline: PresenceStore.isMobileOnline(user.id), isVROnline: PresenceStore.isVROnline(user.id), status: PresenceStore.getStatus(user.id), activities: PresenceStore.getActivities(user.id) };
    return obj;
  });
  const status = stateFromStoresObject.status;
  let extractTimestampResult;
  ({ isMobileOnline, isVROnline, activities } = stateFromStoresObject);
  if (null != lastMessage) {
    const tmp2Result = SnowflakeUtilsDefault;
    extractTimestampResult = tmp2Result.extractTimestamp(lastMessage.id);
  }
  let relativeTimestamp = null;
  if (null != extractTimestampResult) {
    const tmp6Result = user(9092);
    relativeTimestamp = tmp6Result.getRelativeTimestamp(extractTimestampResult);
  }
  let str = "text-muted";
  if (unread) {
    str = "text-muted";
    if (!flag) {
      str = "text-default";
    }
  }
  let obj5 = { onPress: callback, underlayColor: tmp.pressableUnderlayColor.backgroundColor, style: items4, children: tmp2Result6(tmp16(tmp17, obj10), { fontScale }) };
  items4 = [tmp.pressable, { borderRadius: tmp4.container.borderRadius }];
  const tmp2Result5 = renderChannelPressableWrapperDefault;
  const PressableHighlight = tmp6(6865).PressableHighlight;
  tmp16 = closure_15;
  let obj6 = { unread, resolvedUnreadSetting: UnreadSetting.ALL_MESSAGES };
  const items5 = [, , ];
  tmp2Result6 = renderChannelWrapperDefault;
  items5[0] = closure_13(UnreadBadgeDefault, obj6);
  let obj7 = { user, guildId: "Date", isMobileOnline, isVROnline, status: tmp19, streaming: tmp2(8898)(activities), style: tmp4.icon.margin, size: tmp4.icon.avatarSize, animate: tmp21, typing: flag2, autoStatusCutout: null };
  const Avatar = tmp6(1188).Avatar;
  tmp19 = null;
  tmp17 = closure_14;
  const tmp18 = UnreadSetting;
  if (!user.isSystemUser()) {
    tmp19 = null;
    if (status !== StatusTypes.OFFLINE) {
      tmp19 = status;
    }
  }
  tmp21 = !stateFromStores1;
  if (tmp21) {
    tmp21 = flag2 || unread;
  }
  items5[1] = closure_13(Avatar, obj7);
  const tmp2Result7 = renderChannelContentDefault;
  if (comparator == null) {
    const tmp2Result8 = UserUtilsDefault;
    comparator = tmp2Result8.getUserTag(user);
  }
  const obj8 = { name: comparator, subtitle: tmp14Result, unread, resolvedUnreadSetting: tmp18.ALL_MESSAGES, muted: flag, lastMessageTimestampString: relativeTimestamp, mentionCount: num, mentionBadge: renderChannelBadgeDefault({ mentionCount: num, locale: stateFromStores }) };
  tmp14Result = undefined;
  if (null != lastMessage) {
    if (null != channel) {
      const obj9 = { channel, message: lastMessage, color: str, muted: flag, layout: user(9107).ChannelListLayoutTypes.COMPACT };
      const ChannelRowPreview = tmp6(10942).ChannelRowPreview;
      tmp14Result = tmp14(ChannelRowPreview, obj9);
    }
  }
  obj10 = { children: items5 };
  items5[2] = tmp2Result7(obj8);
  return tmp2Result5(closure_13(PressableHighlight, obj5));
}
function UserResultWithChannel(arg0) {
  let channel;
  let id;
  let mentionCount;
  let tmp4;
  let unread;
  ({ user: require, channel } = arg0);
  const items = [UserGuildSettingsStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => UserGuildSettingsStore.isChannelMuted(undefined, channel.id));
  const obj2 = useChannelUnreadBadgeState;
  const baseChannelUnreadBadgeState = obj2.useBaseChannelUnreadBadgeState(channel, stateFromStores);
  ({ unread, mentionCount } = baseChannelUnreadBadgeState);
  const items1 = [TypingStore];
  const obj3 = get_initialized;
  const stateFromStores1 = obj3.useStateFromStores(items1, () => TypingStore.isTyping(channel.id, require.id));
  const obj4 = { channel, lastMessage: tmp4, unread, mentionCount, muted: stateFromStores, isTyping: stateFromStores1 };
  tmp4 = channel(17461)(channel, { unread });
  const merged = Object.assign(arg0);
  return closure_13(UserResult, obj4);
}
const StatusTypes = Constants.StatusTypes;
const UnreadSetting = ReadStateConstants.UnreadSetting;
({ jsx: map1, Fragment: closure_14, jsxs: closure_15 } = Fragment);
let obj = { pressable: { flex: 1 }, pressableUnderlayColor: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
let closure_16 = createStyles.createStyles(obj);
const memoResult = react.memo(function LaunchPadSearchResultUser(user) {
  let tmp7;
  user = user.user;
  const items = [ChannelStore];
  const obj = user(504);
  let closure_1 = obj.useStateFromStores(items, () => ChannelStore.getDMFromUserId(user.id));
  const items1 = [ChannelStore];
  const obj2 = user(504);
  const stateFromStores = obj2.useStateFromStores(items1, () => ChannelStore.getChannel(closure_1));
  if (null != stateFromStores) {
    const obj3 = { channel: stateFromStores };
    const merged = Object.assign(user);
    tmp7 = closure_13(UserResultWithChannel, obj3);
  } else {
    const obj4 = {};
    const merged1 = Object.assign(user);
    tmp7 = closure_13(UserResult, obj4);
  }
  return tmp7;
});
let result = size.fileFinishedImporting("modules/launchpad/native/LaunchPadSearchResultUser.tsx");

export default memoResult;
