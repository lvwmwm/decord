// Module ID: 14979
// Function ID: 14980
// Name: RouteManagerUtils
// Dependencies: [109, 10116, 5251, 5248, 5544, 5327, 5300, 1071, 10117, 3, 5568, 14980, 6237, 1100, 14985, 5971, 9320, 6798, 11371, 9305, 12071, 5541, 572, 5967, 6722, 14986, 14989, 2]
// Exports: cleanupRouteManager, extractParamsFromVoiceModalRoute, initializeRouteManagerIfNeeded, popVoiceRoute, transitionToVoiceRoute

// Module 14979 (RouteManagerUtils)
import LoggerDefault from "Logger" /* 3 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import router_utils from "router_utils" /* 1100 */;
import ChannelRecord from "ChannelRecord" /* 5251 */;
import RouteUtils from "RouteUtils" /* 5568 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5967 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6237 */;
import flow_Client from "flow/Client" /* 6722 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6798 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9320 */;
import ChannelCallStore from "ChannelCallStore" /* 10116 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10117 */;
import _mod14980 from "module_14980" /* 14980 */;
import DefaultRouteActionCreators from "DefaultRouteActionCreators" /* 14985 */;
import RouteManagerDefault from "RouteManager" /* 14986 */;
import conjureRouteRewriterDefault from "conjureRouteRewriter" /* 14989 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import DefaultRouteStore from "DefaultRouteStore" /* 5544 */;
import GuildChannelStore from "GuildChannelStore" /* 5327 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5300 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let Routes;
let unpackModuleId;
function voiceRouteRewriter(location) {
  let channelId;
  let obj2;
  let obj3;
  let pathname;
  let state;
  const obj = { match: obj2.matchPath(pathname, obj3), location };
  ({ state, pathname } = location);
  obj2 = _mod14980;
  obj3 = { path: items, strict: false, exact: false };
  const tmp = extractParams(obj);
  ({ channelId, guildId } = tmp);
  const tmp2 = _objectWithoutProperties(tmp, closure_3);
  const channel = ChannelStore.getChannel(channelId);
  let tmp4 = null;
  if (null != channelId) {
    tmp4 = null;
    if (null != guildId) {
      let type;
      if (channel != null) {
        type = channel.type;
      }
      if (type === ChannelTypes.GUILD_VOICE) {
        const obj4 = { channelId, guildId };
        const merged = Object.assign(tmp2);
        tmp4 = obj4;
      } else {
        let type1;
        if (channel != null) {
          type1 = channel.type;
        }
        tmp4 = null;
      }
    }
  }
  if (null != tmp4) {
    if (logger != null) {
      const _JSON = JSON;
      const _HermesInternal = HermesInternal;
      logger.log("voiceRouteRewriter: has voiceChannelParams = " + JSON.stringify(tmp4));
    }
    const _HermesInternal2 = HermesInternal;
    const combined = "" + DefaultRouteStore.lastNonVoiceRoute + Routes.VOICE_CHAT_CHANNEL_PARTIAL(tmp4.guildId, tmp4.channelId, tmp4.messageId);
    let tmp17 = null;
    if (combined !== location.pathname) {
      if (logger != null) {
        const _HermesInternal3 = HermesInternal;
        logger.log("voiceRouteRewriter: rewriting route: " + location.pathname + " -> " + combined);
      }
      tmp17 = { path: combined, state };
      const obj6 = { path: combined, state };
    }
    return tmp17;
  } else {
    return null;
  }
}
function saveLastRouteListener(pathname) {
  const obj = DefaultRouteActionCreators;
  obj.saveLastRoute(pathname.pathname);
}
function saveLastNonVoiceRouteListener(pathname) {
  pathname = pathname.pathname;
  const obj = _mod14980;
  const obj2 = { path: items, strict: false, exact: false };
  const matchPathResult = obj.matchPath(pathname, obj2);
  let channelId;
  const getChannel = ChannelStore.getChannel;
  if (matchPathResult != null) {
    channelId = matchPathResult.params.channelId;
  }
  const channel = getChannel(channelId);
  let type;
  if (channel != null) {
    type = channel.type;
  }
  let tmp9 = null;
  if (type !== ChannelTypes.GUILD_VOICE) {
    let type1;
    if (channel != null) {
      type1 = channel.type;
    }
    tmp9 = null;
    if (type1 !== tmp8.GUILD_STAGE_VOICE) {
      const obj3 = { match: matchPathResult, location: pathname };
      tmp9 = extractParams(obj3);
    }
  }
  if (null != tmp9) {
    const tmpResult = DefaultRouteActionCreators;
    const result = tmpResult.saveLastNonVoiceRoute(Routes.CHANNEL(tmp9.guildId, tmp9.channelId));
  }
}
function updateSelectedChannelListener(location, arg1) {
  let channel1;
  let channelId;
  let jumpType;
  let messageId;
  let tmp21;
  let tmp53;
  let tmp55;
  let voiceChannelId;
  let voiceChannelId2;
  let voiceGuildId;
  let voiceGuildId2;
  let voiceMessageId;
  let voiceMessageId2;
  const pathname = location.pathname;
  let obj = channel1(14980);
  const obj2 = { path: items, strict: false, exact: false };
  const matchPathResult = obj.matchPath(pathname, obj2);
  let params;
  if (matchPathResult != null) {
    params = matchPathResult.params;
  }
  if (params == null) {
    params = {};
  }
  const obj3 = { voiceChannelId, voiceGuildId, voiceMessageId };
  const obj4 = { match: matchPathResult, location };
  ({ voiceChannelId, voiceGuildId, voiceMessageId } = params);
  const merged = Object.assign(extractParams(obj4));
  ({ guildId, channelId, messageId, jumpType, voiceChannelId: voiceChannelId2, voiceGuildId: voiceGuildId2, voiceMessageId: voiceMessageId2 } = obj3);
  if (null == voiceChannelId2) {
    if (null == voiceGuildId2) {
      const tmp42 = closure_15;
      if (closure_15 != null) {
        const _JSON5 = JSON;
        const verbose2 = tmp42.verbose;
        const json = JSON.stringify(location);
        const _JSON6 = JSON;
        const _HermesInternal3 = HermesInternal;
        const obj5 = { guildId, channelId, messageId, jumpType, voiceChannelId: voiceChannelId2, voiceGuildId: voiceGuildId2, voiceMessageId: voiceMessageId2 };
        verbose2("UpdateSelectedChannelListener -> no voice route present in " + json + " " + JSON.stringify(obj5) + " ");
      }
      const channel = ChannelStore.getChannel(SelectedChannelStore.getLastSelectedChannelId());
      let isGuildVoiceResult;
      if (channel != null) {
        isGuildVoiceResult = channel.isGuildVoice();
      }
      if (!isGuildVoiceResult) {
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        isGuildVoiceResult = isGuildStageVoiceResult;
      }
      if (isGuildVoiceResult) {
        const popWithKey = ModalActionCreatorsDefault.popWithKey;
        ModalActionCreatorsDefault;
        const tmpResult = channel1(9320);
        popWithKey(tmpResult.getVoiceChannelKey(channel.id));
      }
      const obj18 = GuildActionCreatorsDefault;
      const guild = obj18.selectGuild(guildId);
      const obj6 = { guildId, channelId, messageId, jumpType, skipMessageFetch: tmp5, opensChannel: tmp53, isAppStartupNavigation: tmp55 };
      tmp53 = null != channelId;
      const selectChannel2 = SelectedChannelActionCreatorsDefault.selectChannel;
      SelectedChannelActionCreatorsDefault;
      const tmp50 = importDefault;
      if (tmp53) {
        tmp53 = true !== location.navigationReplace || true === location.openChannel;
      }
      tmp55 = true === location.isAppStartupNavigation && "POP" !== arg1;
      const channel2 = selectChannel2(obj6);
      const tmp57 = null != messageId && null != guildId && null != channelId && tmp50(11371)(channelId);
      if (tmp57) {
        const tmpResult6 = channel1(9305);
        const result = tmpResult6.presentChannelSecondaryViewChat(guildId, channelId);
      }
    }
  }
  channel1 = ChannelStore.getChannel(voiceChannelId2);
  let type;
  if (channel1 != null) {
    type = channel1.type;
  }
  if (type !== ChannelTypes.GUILD_VOICE) {
    let type1;
    if (channel1 != null) {
      type1 = channel1.type;
    }
    if (type1 !== tmp7.GUILD_STAGE_VOICE) {
      const tmp59 = closure_15;
      if (closure_15 != null) {
        let id;
        const log = tmp59.log;
        if (channel1 != null) {
          id = channel1.id;
        }
        const _JSON = JSON;
        const _JSON2 = JSON;
        const obj7 = { guildId, channelId, messageId, jumpType, voiceChannelId: voiceChannelId2, voiceGuildId: voiceGuildId2, voiceMessageId: voiceMessageId2 };
        const json1 = JSON.stringify(location);
        const _HermesInternal = HermesInternal;
        log("UpdateSelectedChannelListener -> !!!VERY BAD!!! channel.id " + id + " (voiceChannelId " + voiceChannelId2 + ") is not a voice channel! and yet RouteUtils thinks it is! " + json1 + " " + JSON.stringify(obj7) + " ");
      }
    }
  }
  const tmp15 = closure_15;
  if (closure_15 != null) {
    const _JSON3 = JSON;
    const verbose = tmp15.verbose;
    const json2 = JSON.stringify(location);
    const _JSON4 = JSON;
    const _HermesInternal2 = HermesInternal;
    const obj8 = { guildId, channelId, messageId, jumpType, voiceChannelId: voiceChannelId2, voiceGuildId: voiceGuildId2, voiceMessageId: voiceMessageId2 };
    verbose("UpdateSelectedChannelListener -> voice route present! " + json2 + " " + JSON.stringify(obj8) + " ");
  }
  let isGuildStageVoiceResult1 = channel1.isGuildStageVoice() && SelectedChannelStore.getVoiceChannelId() === channel1.id;
  if (isGuildStageVoiceResult1) {
    const tmpResult7 = channel1(12071);
    isGuildStageVoiceResult1 = !tmpResult7.isStageUnifiedCall(channel1, "RouteManagerUtils");
  }
  if (isGuildStageVoiceResult1) {
    const obj9 = GuildActionCreatorsDefault;
    const guild1 = obj9.selectGuild(voiceGuildId2);
    const obj10 = { guildId: voiceGuildId2, channelId: voiceChannelId2, messageId: voiceMessageId2, jumpType, isAppStartupNavigation: tmp21 };
    tmp21 = true === location.isAppStartupNavigation;
    const selectChannel = SelectedChannelActionCreatorsDefault.selectChannel;
    SelectedChannelActionCreatorsDefault;
    if (tmp21) {
      tmp21 = "POP" !== arg1;
    }
    const channel3 = selectChannel(obj10);
  }
  const isModalOpen = channel1(5541).isModalOpen;
  channel1(5541);
  const tmpResult9 = channel1(9320);
  if (!isModalOpen(tmpResult9.getVoiceChannelKey(channel1.id))) {
    const popAboveKey = ModalActionCreatorsDefault.popAboveKey;
    ModalActionCreatorsDefault;
    const tmpResult10 = channel1(9320);
    popAboveKey(tmpResult10.getVoiceChannelKey(channel1.id));
    const obj13 = DispatcherDefault;
    obj13.wait(() => {
      const obj = PrivateChannelCallUtils;
      obj.openGuildVoiceModal(channel1);
    });
  }
  const tmp28 = channel1.isGuildVoice() && null != voiceMessageId2 || channel1.isGuildStageVoice();
  if (tmp28) {
    if (isGuildStageVoiceResult1) {
      setVoiceChatDrawerState(channel1.id, VoiceChatDrawerState.OPEN);
    } else {
      const obj14 = ChannelRTCActionCreatorsDefault;
      obj14.updateChatOpen(channel1.id, true);
    }
    const tmp34 = null != voiceGuildId2 && null != voiceChannelId2 && null != voiceMessageId2;
    if (tmp34) {
      const obj15 = ChannelRTCActionCreatorsDefault;
      const result1 = obj15.jumpToVoiceChannelMessage(voiceGuildId2, voiceChannelId2, voiceMessageId2, jumpType);
    }
  }
}
function extractParams(arg0) {
  let _location;
  let channelId;
  let match;
  let tmp;
  ({ match, location: _location } = arg0);
  if (null == match) {
    const obj = { guildId: unpackModuleId, channelId: null, messageId: null, jumpType: flow_Client.JumpType.ANIMATED, skipMessageFetch: false };
    return obj;
  } else {
    let ANIMATED;
    const params = match.params;
    ({ guildId, channelId } = params);
    const messageId = params.messageId;
    if (_location.jumpType === flow_Client.JumpType.INSTANT) {
      ANIMATED = tmp5(6722).JumpType.INSTANT;
    } else {
      ANIMATED = tmp5(6722).JumpType.ANIMATED;
    }
    RouteUtils;
    const obj2 = { guildId: unpackModuleId, channelId: tmp, messageId, jumpType: ANIMATED, skipMessageFetch: _location.skipMessageFetch };
    tmp = null;
    const tmp5Result2 = RouteUtils;
    if (tmp5Result2.isValidChannelId(channelId)) {
      tmp = channelId;
    }
    return obj2;
  }
}
function logRouteChange(pathname) {
  logger.log("Navigated to: " + pathname.pathname);
}
let closure_3 = ["channelId", "guildId"];
const setVoiceChatDrawerState = ChannelCallStore.setVoiceChatDrawerState;
let closure_6 = ChannelRecord.isGuildSelectableChannelType;
({ ME: unpackModuleId, Routes } = Constants);
const ChannelTypes = Constants.ChannelTypes;
const VoiceChatDrawerState = ChannelCallConstants.VoiceChatDrawerState;
const tmp3 = new LoggerDefault("RouteUtils");
const logger = tmp3;
let c16 = false;
const CHANNEL = Routes.CHANNEL;
const RouteParam = RouteUtils.RouteParam;
const guildIdResult = RouteParam.guildId();
const RouteParam2 = RouteUtils.RouteParam;
const CHANNELResult = CHANNEL(guildIdResult, RouteParam2.channelId({ optional: true }), ":messageId?");
const VOICE_CHAT_CHANNEL_PARTIAL = Routes.VOICE_CHAT_CHANNEL_PARTIAL;
const RouteParam3 = RouteUtils.RouteParam;
const guildIdResult1 = RouteParam3.guildId({ name: "voiceGuildId" });
const RouteParam4 = RouteUtils.RouteParam;
const items = ["" + CHANNELResult + VOICE_CHAT_CHANNEL_PARTIAL(guildIdResult1, RouteParam4.channelId({ name: "voiceChannelId" }), ":voiceMessageId?"), CHANNELResult];
let result = size.fileFinishedImporting("modules/routing/native/RouteManagerUtils.tsx");

export const MAIN_DRAWER_ROUTES = CHANNELResult;
export function extractParamsFromVoiceModalRoute(location) {
  let voiceChannelId;
  let voiceGuildId;
  let voiceMessageId;
  const pathname = location.pathname;
  const obj = _mod14980;
  const obj2 = { path: items, strict: false, exact: false };
  const matchPathResult = obj.matchPath(pathname, obj2);
  let params;
  if (matchPathResult != null) {
    params = matchPathResult.params;
  }
  if (params == null) {
    params = {};
  }
  const obj3 = { voiceChannelId, voiceGuildId, voiceMessageId };
  const obj4 = { match: matchPathResult, location };
  ({ voiceChannelId, voiceGuildId, voiceMessageId } = params);
  const merged = Object.assign(extractParams(obj4));
  return obj3;
}
export function popVoiceRoute(guildId) {
  let id;
  const lastNonVoiceRoute = DefaultRouteStore.lastNonVoiceRoute;
  logger.log("popVoiceRoute: last non-voice route is " + lastNonVoiceRoute);
  const obj = { guildId, channelId: null };
  const selectChannel = SelectedChannelActionCreatorsDefault.selectChannel;
  SelectedChannelActionCreatorsDefault;
  const channel = ChannelStore.getChannel(SelectedChannelStore.getLastSelectedChannelId());
  let type;
  const obj2 = SelectedChannelStore;
  if (channel != null) {
    type = channel.type;
  }
  if (null != type) {
    let type1;
    const tmp6 = closure_6;
    if (channel != null) {
      type1 = channel.type;
    }
    if (tmp6(type1)) {
      id = channel.id;
    }
    obj.channelId = id;
    const channel1 = selectChannel(obj);
    const obj3 = router_utils;
    obj3.transitionTo(lastNonVoiceRoute);
  }
  id = obj2.getMostRecentSelectedTextChannelId(guildId);
  if (id == null) {
    const defaultChannel = GuildChannelStore.getDefaultChannel(guildId);
    let id1;
    if (defaultChannel != null) {
      id1 = defaultChannel.id;
    }
    id = id1;
  }
}
export function transitionToVoiceRoute(arg0, arg1) {
  const defaultRoute = DefaultRouteStore.defaultRoute;
  const obj = _mod14980;
  const obj2 = { path: items, strict: false, exact: false };
  const matchPathResult = obj.matchPath(defaultRoute, obj2);
  let params;
  if (matchPathResult != null) {
    params = matchPathResult.params;
  }
  if (params == null) {
    params = {};
  }
  const voiceChannelId = params.voiceChannelId;
  logger.log("transitionToVoiceRoute(<" + arg0 + ">, <" + arg1 + ">), current route " + defaultRoute + " has voiceChannelId " + voiceChannelId);
  const obj4 = logger;
  if (voiceChannelId !== arg1) {
    const tmpResult = router_utils;
    tmpResult.transitionToGuild(arg0, arg1);
  } else {
    const _HermesInternal = HermesInternal;
    obj4.log("transitionToVoiceRoute -> " + voiceChannelId + " === " + arg1 + ". staying where we are");
  }
}
export { voiceRouteRewriter };
export { saveLastRouteListener };
export { saveLastNonVoiceRouteListener };
export { updateSelectedChannelListener };
export { extractParams };
export function initializeRouteManagerIfNeeded() {
  const tmp = c16;
  if (!tmp) {
    const obj = RouteManagerDefault;
    obj.addRouteRewriter(voiceRouteRewriter);
    const obj2 = RouteManagerDefault;
    obj2.addRouteRewriter(conjureRouteRewriterDefault);
    const obj3 = RouteManagerDefault;
    const result = obj3.addRouteChangeListener(saveLastRouteListener);
    const obj4 = RouteManagerDefault;
    const result1 = obj4.addRouteChangeListener(saveLastNonVoiceRouteListener);
    const obj5 = RouteManagerDefault;
    const result2 = obj5.addRouteChangeListener(updateSelectedChannelListener);
    const obj6 = RouteManagerDefault;
    const result3 = obj6.addRouteChangeListener(logRouteChange);
    const obj7 = RouteManagerDefault;
    obj7.initialize();
    c16 = true;
  }
}
export function cleanupRouteManager() {
  const tmp = c16;
  if (tmp) {
    const obj = RouteManagerDefault;
    obj.removeRouteRewriter(voiceRouteRewriter);
    const obj2 = RouteManagerDefault;
    obj2.removeRouteRewriter(conjureRouteRewriterDefault);
    const obj3 = RouteManagerDefault;
    const result = obj3.removeRouteChangeListener(saveLastRouteListener);
    const obj4 = RouteManagerDefault;
    const result1 = obj4.removeRouteChangeListener(saveLastNonVoiceRouteListener);
    const obj5 = RouteManagerDefault;
    const result2 = obj5.removeRouteChangeListener(updateSelectedChannelListener);
    const obj6 = RouteManagerDefault;
    const result3 = obj6.removeRouteChangeListener(logRouteChange);
    const obj7 = RouteManagerDefault;
    obj7.cleanup();
    c16 = false;
  }
}
