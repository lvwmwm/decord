// Module ID: 9302
// Function ID: 9303
// Name: ChannelActions
// Dependencies: [19, 17, 6331, 5253, 5250, 5591, 9303, 1071, 9304, 21, 5398, 9307, 6962, 9308, 1114, 9310, 575, 9312, 6992, 1510, 9314, 9315, 9322, 504, 7949, 9323, 15279, 13161, 15282, 15283, 9324, 15294, 7588, 13929, 9318, 1383, 5992, 12602, 12625, 12526, 1109, 5544, 12928, 6964, 11569, 15295, 15284, 7107, 14452, 6069, 15296, 15297, 2]
// Exports: default

// Module 9302 (ChannelActions)
import react_native from "react-native" /* 17 */;
import react2 from "react" /* 19 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import VoiceNormalIcon2 from "VoiceNormalIcon" /* 6992 */;
import ChannelDetailsStore from "ChannelDetailsStore" /* 9303 */;
import TrackingConstants from "TrackingConstants" /* 9304 */;
import PhoneCallIcon2 from "PhoneCallIcon" /* 9310 */;
import PhoneHangUpIcon2 from "PhoneHangUpIcon" /* 9312 */;
import ForumActionCreatorsDefault from "ForumActionCreators" /* 9318 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9324 */;
import showThreadBrowserModalDefault from "showThreadBrowserModal" /* 11569 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12526 */;
import useSearchContext from "useSearchContext" /* 12602 */;
import TrackingDefault from "Tracking" /* 12625 */;
import GuildDirectorySearchModalActionCreatorsDefault from "GuildDirectorySearchModalActionCreators" /* 13929 */;
import closeAndExitAppChannelDefault from "closeAndExitAppChannel" /* 14452 */;
import IconActionButtonDefault from "IconActionButton" /* 15284 */;
import ConversationCoachmark from "ConversationCoachmark" /* 15295 */;
import PrivateChannelButtonsDefault from "PrivateChannelButtons" /* 15297 */;
import ActiveThreadsStore from "ActiveThreadsStore" /* 6331 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import VoiceStateStore from "VoiceStateStore" /* 5591 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let navigation;

let c10;
let closure_12;
let closure_14;
let closure_15;
let hasOwnProperty;
let metroRequire;
let unpackModuleId;
function JoinCallIcon() {
  const obj = { size: "sm", color: nativeDefault.unsafe_rawColors.GREEN_360 };
  const PhoneCallIcon = PhoneCallIcon2.PhoneCallIcon;
  return gesture(PhoneCallIcon, obj);
}
function EndCallIcon() {
  const obj = { size: "sm", color: nativeDefault.unsafe_rawColors.RED_400 };
  const PhoneHangUpIcon = PhoneHangUpIcon2.PhoneHangUpIcon;
  return gesture(PhoneHangUpIcon, obj);
}
function LfgVoiceActiveIcon() {
  const obj = { size: "sm", color: nativeDefault.unsafe_rawColors.GREEN_360 };
  const VoiceNormalIcon = VoiceNormalIcon2.VoiceNormalIcon;
  return gesture(VoiceNormalIcon, obj);
}
function LfgVoiceInactiveIcon() {
  return gesture(VoiceNormalIcon2.VoiceNormalIcon, { size: "sm" });
}
function ChannelActionButtons(channel) {
  let StringResult;
  let StringResult1;
  let fn2;
  let hasUnread;
  let intl;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let items4;
  let mentionCount;
  let string2Result;
  let stringResult;
  channel = channel.channel;
  const screenIndex = channel.screenIndex;
  let flag = channel.isNavigationScreen;
  if (flag === undefined) {
    flag = true;
  }
  let items1;
  let closure_6;
  let hasChannelOverflowMenu;
  const tmp2 = channel;
  const tmp3 = flag;
  let tmp = closure_17();
  let obj = channel(flag[19]);
  navigation = obj.useNavigation();
  const tmp5 = screenIndex(flag[20])(channel);
  let obj2 = channel(flag[21]);
  const canSearchForumPosts = obj2.useCanSearchForumPosts(channel);
  let tmp7 = screenIndex(flag[22])();
  let obj3 = channel(flag[23]);
  const items = [items1];
  items1 = [];
  const stateFromStores = obj3.useStateFromStores(items, () => ActiveThreadsStore.hasThreadsForChannel(channel.guild_id, channel.id));
  let obj4 = channel(flag[24]);
  const canJoinThreadVoice = obj4.useCanJoinThreadVoice(channel);
  let obj5 = channel(flag[23]);
  const items2 = [VoiceStateStore];
  const stateFromStores1 = obj5.useStateFromStores(items2, () => VoiceStateStore.isInChannel(channel.id));
  let obj6 = channel(flag[23]);
  const items3 = [VoiceStateStore];
  const stateFromStores2 = obj6.useStateFromStores(items3, () => Object.keys(VoiceStateStore.getVoiceStatesForChannel(channel.id)).length);
  let fn = screenIndex(flag[25])(channel);
  const obj7 = channel(flag[26]);
  const conversationsHeaderButton = obj7.useConversationsHeaderButton(channel);
  const obj8 = channel(flag[27]);
  const isGameInvitePostVoiceEnabled = obj8.useIsGameInvitePostVoiceEnabled(channel);
  const obj9 = channel(flag[27]);
  const isGameInvitesPost = obj9.useIsGameInvitesPost(channel);
  let tmp16 = closure_6(channel.type);
  if (tmp16) {
    tmp16 = "channel-secondary-view-chat" !== screenIndex;
  }
  closure_6 = tmp16;
  let tmp2Result = tmp2(tmp3[11]);
  let id = null;
  const useChannelChatUnread = tmp2Result.useChannelChatUnread;
  if (tmp16) {
    id = channel.id;
  }
  const channelChatUnread = useChannelChatUnread(id);
  ({ hasUnread, mentionCount } = channelChatUnread);
  let tmp20 = null;
  if (tmp16) {
    if (!hasUnread) {
      hasUnread = mentionCount > 0;
    }
    const obj10 = {
      IconComponent: tmp2(tmp3[12]).ChatIcon,
      iconSize: "md",
      onPress() {
          screenIndex(flag[13])(channel.guild_id, channel.id);
        },
      accessibilityLabel: intl.string(tmp2(tmp3[14]).t.kkKapG),
      badge: hasUnread,
      badgePosition: "right",
      buttonText: StringResult
    };
    intl = tmp2(tmp3[14]).intl;
    StringResult = undefined;
    if (hasUnread) {
      if (mentionCount > 0) {
        const _String = String;
        StringResult = String(mentionCount);
      }
    }
    tmp20 = obj10;
  }
  const tmp23 = screenIndex(tmp3[28])(channel, tmp16);
  const tmp2Result2 = tmp2(tmp3[29]);
  hasChannelOverflowMenu = tmp2Result2.useHasChannelOverflowMenu(channel, screenIndex);
  if (canJoinThreadVoice) {
    if (isGameInvitesPost) {
      if (isGameInvitePostVoiceEnabled) {
        const obj11 = { IconComponent: stateFromStores1 || stateFromStores2 > 0 ? LfgVoiceActiveIcon : LfgVoiceInactiveIcon, buttonText: StringResult1, buttonTextColor: "text-feedback-positive", onPress: fn, accessibilityLabel: string2Result };
        StringResult1 = undefined;
        const push2 = items1.push;
        if (stateFromStores1 || stateFromStores2 > 0) {
          if (stateFromStores2 > 0) {
            const _String2 = String;
            StringResult1 = String(stateFromStores2);
          }
        }
        if (stateFromStores1) {
          fn = () => {
            const obj = PrivateChannelCallUtils;
            return obj.openChannelCallModal(channel);
          };
        }
        const intl3 = tmp2(tmp3[14]).intl;
        const string2 = intl3.string;
        const t2 = tmp2(tmp3[14]).t;
        if (stateFromStores1) {
          string2Result = string2(t2["4ry6yi"]);
        } else {
          string2Result = string2(t2.My50nf);
        }
        push2(obj11);
      }
    } else {
      const tmp25 = channel.isVocalThread() && stateFromStores2 > 0;
      if (tmp25) {
        const obj12 = { IconComponent: stateFromStores1 ? EndCallIcon : JoinCallIcon, onPress: fn2, accessibilityLabel: stringResult };
        fn2 = fn;
        const push = items1.push;
        if (!stateFromStores1) {
          fn2 = () => {
            const obj = PrivateChannelCallUtils;
            return obj.openChannelCallModal(channel);
          };
        }
        const intl2 = tmp2(tmp3[14]).intl;
        const string = intl2.string;
        const t = tmp2(tmp3[14]).t;
        if (stateFromStores1) {
          stringResult = string(t["4ry6yi"]);
        } else {
          stringResult = string(t.My50nf);
        }
        push(obj12);
      }
    }
  }
  const type = channel.type;
  if (constants.GUILD_DIRECTORY === type) {
    const push5 = items1.push;
    const obj13 = {
      source: screenIndex(tmp3[31]),
      IconComponent: tmp2(tmp3[32]).MagnifyingGlassIcon,
      onPress() {
          const obj = GuildDirectorySearchModalActionCreatorsDefault;
          const obj2 = { channel };
          obj.open(obj2);
        },
      accessibilityLabel: intl6.string(tmp2(tmp3[14]).t["5h0QOP"])
    };
    intl6 = tmp2(tmp3[14]).intl;
    push5(obj13);
  } else {
    if (constants.GUILD_FORUM !== type) {
      if (constants.GUILD_MEDIA !== type) {
        if (!tmp16) {
          if (null != conversationsHeaderButton) {
            items1.push(conversationsHeaderButton);
          }
          const push3 = items1.push;
          const obj14 = {
            source: screenIndex(tmp3[31]),
            IconComponent: tmp2(tmp3[32]).MagnifyingGlassIcon,
            onPress() {
                      closure_9(channel.id, true, "initial");
                      const obj2 = PlatformUtils;
                      if (obj2.isIOS()) {
                        const tmp2Result = ChatInputUtils;
                        const chatInputRef = tmp2Result.getChatInputRef(obj.id, screenIndex);
                        if (chatInputRef != null) {
                          chatInputRef.blur();
                        }
                      }
                      const isThreadResult = channel.isThread();
                      const guildId = obj.getGuildId();
                      const tmp2Result4 = useSearchContext;
                      const channelDetailsSearchContext = tmp2Result4.getChannelDetailsSearchContext(obj.id, guildId, isThreadResult);
                      const obj3 = { searchContext: channelDetailsSearchContext, searchLocation: constants.CHANNEL_HEADER };
                      const obj6 = TrackingDefault;
                      obj6.trackSearchOpened(obj3);
                      const tmp2Result5 = SwipeToMemberListUtils;
                      if (tmp2Result5.isSwipeToMemberListEnabledForChannel(channel.id)) {
                        const ComponentDispatch = tmp2(1109).ComponentDispatch;
                        const obj4 = { source: "channel-header-search", channelId: channel.id, screenIndex };
                        ComponentDispatch.dispatch(constants.SHOW_CHANNEL_DETAILS, obj4);
                      } else {
                        const tmp2Result6 = RootNavigationRef;
                        const rootNavigationRef = tmp2Result6.getRootNavigationRef();
                        if (null != rootNavigationRef) {
                          if (rootNavigationRef.isReady()) {
                            const obj5 = { channelId: channel.id, search: true, source: "channel-header-search" };
                            rootNavigationRef.navigate("sidebar", obj5);
                          }
                        }
                      }
                    },
            accessibilityLabel: intl4.string(tmp2(tmp3[14]).t["5h0QOP"])
          };
          intl4 = tmp2(tmp3[14]).intl;
          push3(obj14);
        }
      }
    }
    if (canSearchForumPosts) {
      const push4 = items1.push;
      const obj15 = {
        source: screenIndex(tmp3[31]),
        IconComponent: tmp2(tmp3[32]).MagnifyingGlassIcon,
        onPress() {
              const obj = ForumActionCreatorsDefault;
              const result = obj.updateForumSearchQuery(channel.id, "");
            },
        accessibilityLabel: intl5.string(tmp2(tmp3[14]).t["5h0QOP"])
      };
      intl5 = tmp2(tmp3[14]).intl;
      push4(obj15);
    }
  }
  if (null != tmp23) {
    items1.push(tmp23);
  }
  if (null != tmp20) {
    items1.push(tmp20);
  }
  if (tmp7) {
    tmp7 = 0 !== items1.length;
  }
  if (!tmp7) {
    let hasItem = conversationsHeaderButton.has(channel.type);
    let tmp42 = !hasItem && stateFromStores;
    if (tmp42) {
      const GUILD_THREADS_ONLY = constants2.GUILD_THREADS_ONLY;
      tmp42 = !GUILD_THREADS_ONLY.has(channel.type);
    }
    if (hasItem) {
      hasItem = !tmp5;
    }
    if (hasItem) {
      hasItem = !channel.isForumLikeChannel();
    }
    if (hasItem) {
      hasItem = tmp42;
    }
    tmp7 = !hasItem;
  }
  if (!tmp7) {
    const unshift = items1.unshift;
    const obj16 = {
      source: screenIndex(tmp3[42]),
      IconComponent: tmp2(tmp3[43]).ThreadIcon,
      onPress() {
          return showThreadBrowserModalDefault(channel);
        },
      accessibilityLabel: intl7.string(tmp2(tmp3[14]).t.B2panI)
    };
    intl7 = tmp2(tmp3[14]).intl;
    unshift(obj16);
  }
  const obj17 = { style: tmp.actionWrapper, children: items4 };
  items4 = [
    items1.map((accessibilityLabel, index) => {
      let tmp11;
      let closure_0 = accessibilityLabel;
      let tmp = index === items1.length - 1 && !hasChannelOverflowMenu;
      if (tmp) {
        tmp = !closure_6;
      }
      if (accessibilityLabel === conversationsHeaderButton) {
        const obj2 = {
          isLast: tmp,
          children(arg0) {
              closure_0 = arg0;
              const obj = {
                noMargin: true,
                onPress(arg0) {
                  closure_0();
                  const onPress = closure_0.onPress;
                  if (onPress != null) {
                    onPress(arg0);
                  }
                }
              };
              const tmp = closure_1_1(closure_1_2[46]);
              const merged = Object.assign(closure_0);
              return closure_1_14(tmp, obj);
            }
        };
        tmp11 = gesture(ConversationCoachmark.ConversationCoachmark, obj2, accessibilityLabel.accessibilityLabel);
      } else {
        IconActionButtonDefault;
        let merged = Object.assign(accessibilityLabel);
        tmp11 = <tmp7 noMargin={tmp} key={arg0.accessibilityLabel} />;
      }
      return tmp11;
    }),
  ,

  ];
  const tmp45 = closure_15;
  const tmp46 = navigation;
  if (hasChannelOverflowMenu) {
    const obj18 = { channel, noMargin: !tmp16 };
    hasChannelOverflowMenu = closure_14(tmp4(tmp3[29]), obj18);
  }
  items4[1] = hasChannelOverflowMenu;
  if (tmp16) {
    const obj19 = {
      noMargin: true,
      IconComponent: tmp2(tmp3[47]).XSmallIcon,
      iconSize: "md",
      onPress() {
          const obj = { exit: true, navigation, isNavigationScreen: flag };
          return closeAndExitAppChannelDefault(channel, obj);
        },
      accessibilityLabel: intl8.string(tmp2(tmp3[14]).t.VkMnR2)
    };
    const tmp4Result = screenIndex(tmp3[46]);
    intl8 = tmp2(tmp3[14]).intl;
    tmp16 = closure_14(tmp4Result, obj19);
  }
  items4[2] = tmp16;
  return tmp45(tmp46, obj17);
}
function WrappedChannelNavButtons(channelId) {
  let isNavigationScreen;
  let screenIndex;
  let showCreateThread;
  channelId = channelId.channelId;
  ({ screenIndex, isNavigationScreen, showCreateThread } = channelId);
  const items = [ChannelStore];
  const obj = channelId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  channelId(6069);
  let tmp4 = null;
  if (null != stateFromStores) {
    tmp4 = null;
    if (!tmp3) {
      tmp4 = null;
      if (!showCreateThread) {
        const obj2 = { channel: stateFromStores, screenIndex, isNavigationScreen };
        tmp4 = closure_14(ChannelActionButtons, obj2);
      }
    }
  }
  return tmp4;
}
const View = react_native.View;
({ THREADED_CHANNEL_TYPES: hasOwnProperty, isChannelChatInSidebar: metroRequire } = ChannelRecord);
let closure_9 = ChannelDetailsStore.setIsChannelDetailsSearchActive;
({ ChannelTypes: c10, ChannelTypesSets: unpackModuleId, ComponentActions: closure_12 } = Constants);
let closure_13 = TrackingConstants.SearchEntrypointAnalyticsLocations;
({ jsx: closure_14, jsxs: closure_15 } = Fragment);
const createElement = react2.createElement;
let closure_17 = createStyles.createStyles({ actionWrapper: { flexShrink: 0, flexDirection: "row", alignItems: "center" } });
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/ChannelActions.tsx");

export default function ChannelActions(channelId) {
  let containerStyle;
  let isDM;
  let isMultiUserDM;
  let isNavigationScreen;
  let showCreateThread;
  let tmp4Result;
  channelId = channelId.channelId;
  const screenIndex = channelId.screenIndex;
  ({ containerStyle, isNavigationScreen, showCreateThread } = channelId);
  let tmp = channelId;
  let obj = channelId(504);
  const items = [ChannelStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let flag2;
    const channel = ChannelStore.getChannel(channelId);
    let flag;
    const obj = ChannelStore;
    const tmp = channelId;
    if (channel != null) {
      flag = channel.isMultiUserDM();
    }
    if (flag == null) {
      flag = false;
    }
    const obj2 = { isMultiUserDM: flag, isDM: flag2 };
    const channel1 = obj.getChannel(tmp);
    flag2 = undefined;
    if (channel1 != null) {
      flag2 = channel1.isDM();
    }
    if (flag2 == null) {
      flag2 = false;
    }
    return obj2;
  });
  ({ isMultiUserDM, isDM } = stateFromStoresObject);
  let obj2 = channelId(9315);
  const obj3 = { style: containerStyle, children: tmp4Result };
  const tmp5 = View;
  if (obj2.useHasForumSearchQuery(channelId)) {
    const obj4 = { channelId };
    tmp4Result = tmp4(tmp(15296).ForumChannelCloseSearchButton, obj4);
  } else {
    if (!isDM) {
      if (!isMultiUserDM) {
        const obj5 = { channelId, screenIndex, isNavigationScreen, showCreateThread };
        tmp4Result = tmp4(WrappedChannelNavButtons, obj5);
      }
    }
    const obj6 = { channelId, screenIndex };
    tmp4Result = tmp4(PrivateChannelButtonsDefault, obj6);
  }
  return closure_14(tmp5, obj3);
};
