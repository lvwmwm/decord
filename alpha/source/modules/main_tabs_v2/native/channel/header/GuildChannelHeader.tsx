// Module ID: 15143
// Function ID: 15144
// Name: GuildChannelHeader
// Dependencies: [32, 19, 17, 15144, 5978, 5251, 7969, 5248, 5764, 5260, 5338, 1392, 1071, 5243, 21, 5914, 575, 504, 12238, 7152, 11555, 1114, 6020, 15139, 12220, 7903, 15145, 5923, 9911, 5232, 2198, 6918, 11979, 11498, 7902, 15146, 15132, 2]

// Module 15143 (GuildChannelHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2198 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5243 */;
import ChannelRecord from "ChannelRecord" /* 5251 */;
import useChannelName from "useChannelName" /* 6020 */;
import age_gate_AgeGateUtils from "age_gate/AgeGateUtils" /* 11555 */;
import ChannelHeader from "ChannelHeader" /* 15132 */;
import openConjureAppChannelSheetDefault from "openConjureAppChannelSheet" /* 15146 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelMemberCountStore from "ChannelMemberCountStore" /* 15144 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5978 */;
import ChannelMemberStore from "ChannelMemberStore" /* 7969 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import GuildMemberCountStore from "GuildMemberCountStore" /* 5764 */;
import GuildStore from "GuildStore" /* 5260 */;
import RelationshipStore from "RelationshipStore" /* 5338 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let closure_15;
let closure_16;
let closure_17;
let closure_19;
let closure_20;
let closure_21;
let tmp;
const utils_ChannelUtils = tmp(6918);
function GuildChannelMemberCount(channel) {
  let online;
  let total;
  channel = channel.channel;
  let flag = channel.withSeparator;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = channel;
  let tmp2 = dependencyMap;
  let obj = channel(5914);
  const token = obj.useToken(nativeDefault.modules.mobile.CHANNEL_HEADER_ICON_SIZE);
  const items = [ChannelMemberStore, ChannelMemberCountStore];
  const obj2 = channel(504);
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    let memberCount;
    const groups = ChannelMemberStore.getProps(channel.guild_id, channel.id).groups;
    let flag = false;
    let flag2 = false;
    let num = 0;
    let num2 = 0;
    for (const item10021 of groups) {
      let tmp = item10021;
      let tmp2 = 0 !== item10021.count;
      if (tmp2) {
        tmp2 = tmp.id !== constants.UNKNOWN;
      }
      if (tmp2) {
        flag = true;
        num = num + tmp.count;
        if (tmp.id === constants.OFFLINE) {
          flag2 = true;
        } else {
          num2 = num2 + tmp.count;
        }
      }
      continue;
    }
    if (flag) {
      let tmp14 = null;
      if (flag2) {
        tmp14 = num;
      }
      memberCount = { total: tmp14, online: num2 };
      const obj = { total: tmp14, online: num2 };
    } else {
      memberCount = ChannelMemberCountStore.getMemberCount(channel.id);
    }
    return memberCount;
  });
  ({ online, total } = stateFromStoresObject);
  const items1 = [, ];
  ({ guild_id: arr2[0], id: arr2[1] } = channel);
  const effect = react.useEffect(() => {
    const count = ChannelMemberCountStore.requestCount(channel.guild_id, channel.id);
  }, items1);
  if (null == total) {
    if (null != online) {
      let num2 = 500;
    }
    const tmpResult = tmp(12238);
    let tmp6 = tmpResult;
    let tmp7 = online;
    let tmp8 = total;
    let tmp9 = flag;
    return tmpResult.renderMemberCountText(online, total, flag, tmp(7152).ICON_SIZE[token]);
  } else {
    let num = 500;
  }
}
function computeVisibleChannelName(channel) {
  let guildId;
  let isConnected;
  let showCreateThread;
  let stringResult;
  channel = channel.channel;
  ({ guildId, showCreateThread, isConnected } = channel);
  const obj = age_gate_AgeGateUtils;
  if (obj.shouldNSFWGateGuild(guildId)) {
    const intl3 = tmp(1114).intl;
    stringResult = intl3.string(tmp(1114).t.HbPHt1);
  } else if (showCreateThread) {
    const intl2 = tmp(1114).intl;
    stringResult = intl2.string(tmp(1114).t["4WNcpu"]);
  } else if (null == channel) {
    let stringResult1;
    const intl = tmp(1114).intl;
    const string = intl.string;
    const t = tmp(1114).t;
    if (isConnected) {
      stringResult1 = string(t.ai6Lbr);
    } else {
      stringResult1 = string(t.ZTNur7);
    }
    stringResult = stringResult1;
  } else {
    const tmpResult = useChannelName;
    stringResult = tmpResult.computeChannelName(channel, UserStore, RelationshipStore);
  }
  return stringResult;
}
function ChannelLinkedLobbyCoachmark(guild) {
  let closure_2;
  let closure_3;
  guild = guild.guild;
  const channel = guild.channel;
  _slicedToArray = undefined;
  const iconRef = guild.iconRef;
  let tmp = guild(9911);
  const useSelectedDismissibleContent = tmp.useSelectedDismissibleContent;
  const items = [guild(5232).DismissibleContent.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP];
  const tmp2 = _slicedToArray(useSelectedDismissibleContent(items, { bypassAutoDismiss: true }), 2);
  const tmp3 = tmp2[1];
  dependencyMap = tmp3;
  const tmp4 = tmp2[0] === guild(5232).DismissibleContent.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP;
  _slicedToArray = tmp4;
  const items1 = [channel, guild, tmp3, tmp4];
  const memo = react.useMemo(() => {
    let channelIconWithGuild;
    let format;
    let intl;
    let linkedLobby;
    let obj2;
    let obj3;
    let w8VWRT;
    const obj = {
      title: intl.string(intl4.t.YIVr4B),
      description: format(w8VWRT, obj2),
      visible: null != linkedLobby && closure_3,
      position: "bottom",
      offsetY: 15,
      onDismiss() {
        return closure_1_2(constants.USER_DISMISS);
      },
      imgSource: channelIconWithGuild
    };
    intl = intl4.intl;
    const intl2 = intl4.intl;
    format = intl2.format;
    obj2 = { helpdeskArticle: obj3.getArticleURL(constants.LINKED_LOBBIES) };
    w8VWRT = intl4.t.w8VWRT;
    linkedLobby = undefined;
    obj3 = HelpdeskUtilsDefault;
    if (channel != null) {
      linkedLobby = tmp3.linkedLobby;
    }
    channelIconWithGuild = undefined;
    if (null != channel) {
      const tmpResult = utils_ChannelUtils;
      channelIconWithGuild = tmpResult.getChannelIconWithGuild(tmp3, guild);
    }
    return obj;
  }, items1);
  let obj = guild(11979);
  const coachmark = obj.useCoachmark(iconRef, memo);
  return null;
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
const THREAD_CHANNEL_TYPES = ChannelRecord.THREAD_CHANNEL_TYPES;
({ ChannelTypes: closure_15, HelpdeskArticles: closure_16, StatusTypes: closure_17 } = Constants);
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = Fragment);
const memoResult = react.memo(function GuildChannelHeader(channelId) {
  let accessibilitySubtitle;
  let hasSubtitle;
  let isGuildMemberCountVisible;
  let items9;
  let joined;
  let memberCount;
  let node;
  let num3;
  let obj11;
  let obj12;
  let obj14;
  let obj7;
  let pinotChannelLabelText;
  let pressable;
  let result;
  let showCreateThread;
  let tmp2Result24;
  let tmp2Result26;
  channelId = channelId.channelId;
  const screenIndex = channelId.screenIndex;
  const guildId = channelId.guildId;
  ({ pressable, isGuildMemberCountVisible, showCreateThread } = channelId);
  let stateFromStores;
  let isConjureChannelCandidate;
  let obj = stateFromStores;
  const ref = stateFromStores.useRef(null);
  let tmp2 = channelId;
  const items = [ChannelStore];
  const obj2 = channelId(guildId[17]);
  stateFromStores = obj2.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const items1 = [GatewayConnectionStore];
  const obj4 = channelId(guildId[17]);
  const stateFromStores1 = obj4.useStateFromStores(items1, () => GatewayConnectionStore.isConnected());
  let parentChannelId = screenIndex(guildId[33])(channelId);
  const items2 = [ChannelStore];
  const obj5 = channelId(guildId[17]);
  const stateFromStores2 = obj5.useStateFromStores(items2, () => {
    if (null != stateFromStores) {
      let channel;
      const tmp2 = showCreateThread;
      if (!tmp2) {
        if (null != stateFromStores) {
          if (null != stateFromStores.parent_id) {
            if (THREAD_CHANNEL_TYPES.has(stateFromStores.type)) {
              channel = ChannelStore.getChannel(tmp.parent_id);
            }
          }
        }
      }
      return channel;
    }
    parentChannelId = undefined;
    const getChannel = ChannelStore.getChannel;
    if (parentChannelId != null) {
      parentChannelId = parentChannelId.parentChannelId;
    }
    channel = getChannel(parentChannelId);
  });
  const tmp4 = GatewayConnectionStore;
  if (pressable) {
    pressable = null != stateFromStores;
  }
  if (pressable) {
    pressable = !showCreateThread;
  }
  const items3 = [GuildStore];
  const tmp2Result = tmp2(guildId[17]);
  const stateFromStores3 = tmp2Result.useStateFromStores(items3, () => GuildStore.getGuild(guildId));
  let type;
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  let tmp11 = type === constants.GUILD_APP && !showCreateThread;
  if (tmp11) {
    tmp11 = "channel-secondary-view-chat" !== screenIndex;
  }
  let renderChannelIconResult = null;
  if (null != stateFromStores) {
    renderChannelIconResult = null;
    if (!showCreateThread) {
      renderChannelIconResult = null;
      if (!tmp11) {
        const tmp2Result14 = tmp2(guildId[18]);
        renderChannelIconResult = tmp2Result14.renderChannelIcon(stateFromStores, stateFromStores3);
      }
    }
  }
  let type1;
  const useIsConjureChannelCandidate = tmp2(tmp3[34]).useIsConjureChannelCandidate;
  tmp2(guildId[34]);
  if (stateFromStores != null) {
    type1 = stateFromStores.type;
  }
  let tmp15 = null;
  if (type1 === constants.GUILD_APP) {
    tmp15 = null;
    if (!showCreateThread) {
      tmp15 = stateFromStores;
    }
  }
  isConjureChannelCandidate = useIsConjureChannelCandidate(tmp15, "GuildChannelHeader");
  const tmp18 = !isGuildMemberCountVisible;
  const tmp2Result16 = tmp2(guildId[15]);
  const token = tmp2Result16.useToken(tmp6(tmp3[16]).modules.mobile.CHANNEL_HEADER_ICON_SIZE);
  const items4 = [tmp4];
  const tmp2Result17 = tmp2(guildId[17]);
  const obj3 = { channel: stateFromStores, guildId, showCreateThread, isConnected: tmp2Result17.useStateFromStores(items4, () => GatewayConnectionStore.isConnected()) };
  const tmp21 = computeVisibleChannelName(obj3);
  const tmp2Result18 = tmp2(guildId[20]);
  let tmp23 = !tmp2Result18.shouldNSFWGateGuild(guildId);
  tmp2Result18.shouldNSFWGateGuild(guildId);
  const tmp20 = computeVisibleChannelName;
  if (tmp23) {
    let tmp24 = showCreateThread;
    if (!tmp24) {
      let isThreadResult;
      if (stateFromStores != null) {
        isThreadResult = stateFromStores.isThread();
      }
      tmp24 = isThreadResult;
    }
    tmp23 = tmp24;
  }
  const intl = tmp2(tmp3[21]).intl;
  const formatToPlainString = intl.formatToPlainString;
  const t = tmp2(tmp3[21]).t;
  const formatToPlainStringResult = formatToPlainString(tmp23 ? t["OkzL+Q"] : t.UbNmGc, { channelName: tmp21 });
  if (tmp23) {
    if (null != stateFromStores2) {
      const tmp2Result19 = tmp2(guildId[18]);
      result = tmp2Result19.renderParentChannelSubTitle(stateFromStores2);
    }
  }
  const items5 = [GuildMemberCountStore];
  const tmp2Result20 = tmp2(guildId[17]);
  let num = tmp2Result20.useStateFromStores(items5, () => memberCount.getMemberCount(guildId));
  if (num == null) {
    num = 0;
  }
  let id;
  const useShouldChannelShowLoadingIndicator = tmp2(tmp3[23]).useShouldChannelShowLoadingIndicator;
  tmp2(guildId[23]);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let isForumLikeChannelResult;
  const shouldChannelShowLoadingIndicator = useShouldChannelShowLoadingIndicator(id);
  if (stateFromStores != null) {
    isForumLikeChannelResult = stateFromStores.isForumLikeChannel();
  }
  let tmp32 = !isForumLikeChannelResult && shouldChannelShowLoadingIndicator;
  let tmp34 = null;
  const useIsPinotChannelLabelVisible = tmp2(tmp3[24]).useIsPinotChannelLabelVisible;
  tmp2(guildId[24]);
  if (!showCreateThread) {
    tmp34 = null;
    if (!tmp11) {
      tmp34 = stateFromStores;
    }
  }
  let isPinotChannelLabelVisible = useIsPinotChannelLabelVisible(tmp34, "mobile_channel_header_label");
  let tmp37 = null;
  const useAppChannelApplication = tmp2(tmp3[25]).useAppChannelApplication;
  tmp2(guildId[25]);
  if (tmp11) {
    tmp37 = stateFromStores;
  }
  const appChannelApplication = useAppChannelApplication(tmp37);
  if (tmp11) {
    let name;
    if (appChannelApplication != null) {
      name = appChannelApplication.name;
    }
    let tmp53;
    if (null != name) {
      if (screenIndex(guildId[26])(name) !== tmp21) {
        tmp53 = name;
      }
    }
    const obj6 = { node: closure_19(tmp2(guildId[18]).AppChannelTitle, obj7), hasSubtitle: null != tmp53, accessibilitySubtitle: tmp53 };
    obj11 = obj6;
    obj7 = { application: appChannelApplication, title: tmp21, accessibleTitle: formatToPlainStringResult, subtitle: tmp53, disableArrow: !pressable };
  } else {
    let tmp40Result;
    if (isPinotChannelLabelVisible) {
      isPinotChannelLabelVisible = !tmp32;
    }
    let tmp39 = !tmp18;
    if (isGuildMemberCountVisible) {
      tmp39 = !isPinotChannelLabelVisible;
    }
    if (tmp39) {
      tmp39 = num < 500;
    }
    if (tmp39) {
      tmp39 = null != stateFromStores;
    }
    if (tmp39) {
      tmp39 = !stateFromStores.isThread();
    }
    if (tmp39) {
      const items6 = [, ];
      ({ GUILD_DIRECTORY: arr7[0], GUILD_FORUM: arr7[1] } = constants);
      tmp39 = !items6.includes(stateFromStores.type);
    }
    if (tmp39) {
      tmp39 = !showCreateThread;
    }
    if (tmp32) {
      tmp40Result = closure_19(tmp2(tmp3[23]).ChannelHeaderLoadingIndicator, {});
    } else {
      let tmp42 = tmp39;
      const tmp40 = closure_21;
      const tmp41 = closure_20;
      if (tmp39) {
        const obj8 = { channel: stateFromStores, withSeparator: null != result };
        tmp42 = closure_19(GuildChannelMemberCount, obj8);
      }
      const items7 = [tmp42, null != stateFromStores2 && result, , ];
      let tmp45 = null;
      if (isPinotChannelLabelVisible) {
        tmp45 = null;
        if (null != result) {
          tmp45 = closure_19(tmp2(tmp3[27]).Text, { variant: "body-sm/medium", color: "text-subtle", children: "\u2022" });
        }
      }
      items7[2] = tmp45;
      let tmp48Result = null;
      if (isPinotChannelLabelVisible) {
        tmp48Result = null;
        if (null != stateFromStores) {
          const obj9 = { channel: stateFromStores, insetStart: num3 };
          num3 = 0;
          const PinotChannelLabel = tmp2(tmp3[24]).PinotChannelLabel;
          const tmp48 = closure_19;
          if (null == result) {
            num3 = tmp2(tmp3[19]).ICON_SIZE[token] + tmp6(tmp3[16]).space.PX_4;
          }
          tmp48Result = tmp48(PinotChannelLabel, obj9);
        }
      }
      const obj10 = { children: items7 };
      items7[3] = tmp48Result;
      tmp40Result = tmp40(tmp41, obj10);
    }
    obj11 = { node: tmp2Result24.renderChannelTitle(tmp21, obj12), hasSubtitle: tmp32, accessibilitySubtitle: pinotChannelLabelText };
    obj12 = { accessibleTitle: formatToPlainStringResult, subtitle: tmp40Result, disableArrow: !pressable, guildId, icon: renderChannelIconResult };
    tmp2Result24 = tmp2(guildId[18]);
    if (!tmp32) {
      tmp32 = tmp39;
    }
    if (!tmp32) {
      tmp32 = null != result;
    }
    if (!tmp32) {
      tmp32 = isPinotChannelLabelVisible;
    }
    pinotChannelLabelText = undefined;
    if (isPinotChannelLabelVisible) {
      const tmp2Result25 = tmp2(guildId[24]);
      pinotChannelLabelText = tmp2Result25.getPinotChannelLabelText();
    }
  }
  const items8 = [channelId, screenIndex, isConjureChannelCandidate];
  ({ node, hasSubtitle, accessibilitySubtitle } = obj11);
  const callback = obj.useCallback(() => {
    const tmp = isConjureChannelCandidate;
    if (tmp) {
      openConjureAppChannelSheetDefault(channelId);
    } else {
      const obj = ChannelHeader;
      const result = obj.navigateToChannelDetails(channelId, screenIndex, "guild-channel-header-title");
    }
  }, items8);
  let tmp58 = null;
  const tmp56 = closure_21;
  if (null != stateFromStores3) {
    let linkedLobby;
    if (stateFromStores != null) {
      linkedLobby = stateFromStores.linkedLobby;
    }
    tmp58 = null;
    if (null != linkedLobby) {
      const obj13 = { ref, children: closure_19(ChannelLinkedLobbyCoachmark, obj14) };
      obj14 = { iconRef: ref, guild: stateFromStores3, channel: stateFromStores };
      tmp58 = closure_19(parentChannelId, obj13);
    }
  }
  const obj15 = { children: items9 };
  items9 = [tmp58, node];
  const tmp56Result = tmp56(closure_20, obj15);
  if (null != stateFromStores) {
    const obj16 = { channel: stateFromStores, guildId, showCreateThread, isConnected: stateFromStores1 };
    const items10 = [tmp20(obj16), accessibilitySubtitle, ];
    const intl2 = tmp2(tmp3[21]).intl;
    const string = intl2.string;
    const t2 = tmp2(tmp3[21]).t;
    items10[2] = string(isConjureChannelCandidate ? t2.OBr7Cw : t2.x87QCk);
    const found = items10.filter((item) => null != item);
    joined = found.join(", ");
  }
  if (pressable) {
    let num4 = 24;
    if (hasSubtitle) {
      num4 = 44;
    }
    const obj17 = { children: tmp2Result26.renderTitleWrapper(tmp56Result, callback, joined, num4) };
    tmp2Result26 = tmp2(guildId[18]);
    return closure_19(closure_20, obj17);
  } else {
    return tmp56Result;
  }
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/GuildChannelHeader.tsx");

export default memoResult;
