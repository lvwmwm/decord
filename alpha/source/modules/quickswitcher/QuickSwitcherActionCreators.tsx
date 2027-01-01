// Module ID: 14478
// Function ID: 14479
// Name: QuickSwitcherActionCreators
// Dependencies: [5, 32, 6271, 14479, 5253, 5250, 2172, 5302, 5768, 9225, 1071, 5256, 1073, 9226, 1259, 8161, 572, 14482, 5966, 9205, 5970, 6240, 5967, 1100, 8192, 12573, 9605, 9610, 7903, 14483, 8522, 7862, 5554, 14484, 14481, 14480, 5550, 8163, 2]
// Exports: hide, search, selectResult, switchToResultInNewTab, toggle, trackOpen

// Module 14478 (QuickSwitcherActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import router_utils from "router_utils" /* 1100 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import conjureServerProject from "conjureServerProject" /* 5554 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import useGuildIdForChannelRoute from "useGuildIdForChannelRoute" /* 5967 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5970 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6240 */;
import InAppNavigationRecord from "InAppNavigationRecord" /* 6271 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import safeTransitionTo from "safeTransitionTo" /* 7903 */;
import ValidationUtilsDefault from "ValidationUtils" /* 8161 */;
import InstantInviteActionCreatorsDefault from "InstantInviteActionCreators" /* 8163 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8192 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8522 */;
import transitionToGuild from "transitionToGuild" /* 9205 */;
import _mod9226 from "module_9226" /* 9226 */;
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9605 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9610 */;
import DimensionActionCreatorsDefault from "DimensionActionCreators" /* 12573 */;
import ChannelTabRoutes from "ChannelTabRoutes" /* 14480 */;
import TabsExperiment from "TabsExperiment" /* 14481 */;
import ChannelTabsActionCreators from "ChannelTabsActionCreators" /* 14482 */;
import PlaygroundAccessExperiment from "PlaygroundAccessExperiment" /* 14483 */;
import showChannelTabLimitToast from "showChannelTabLimitToast" /* 14484 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ChannelTabsStore from "ChannelTabsStore" /* 14479 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import LibraryApplicationStore from "LibraryApplicationStore" /* 2172 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import QuickSwitcherStore from "QuickSwitcherStore" /* 9225 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const safeTransitionToDefault = safeTransitionTo;
let _require, closure_2, maxQueryLength;

let Layers;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let map1;
function getQuickSwitcherOptions(str) {
  const charAtResult = str.charAt(0);
  if (charAtResult === _mod9226.AutocompleterQuerySymbols.USER) {
    let items1;
    const charAtResult1 = str.charAt(1);
    if (charAtResult1 === _mod9226.AutocompleterQuerySymbols.USER) {
      const items = [str.slice(2), _mod9226.AutocompleterResultTypes.USER_GLOBAL];
      items1 = items;
    }
    obj = { query: null, queryMode: null };
    [obj.query, obj.queryMode] = items1;
    _slicedToArray(items1, 2);
    return obj;
  }
  let tmp5 = closure_22[charAtResult];
  if (tmp5 == null) {
    tmp5 = null;
  }
  items1 = [str.replace(regExp, ""), tmp5];
}
function trackClose(QUICKSWITCHER_RESULT_SELECTED, score, QuickSwitcherStore) {
  let query;
  let queryMode;
  let record;
  let score1;
  let tmp14;
  let tmp15;
  let tmp16;
  let type3;
  let flag = QuickSwitcherStore;
  if (QuickSwitcherStore === undefined) {
    flag = false;
  }
  const props = QuickSwitcherStore.getProps();
  ({ results, queryMode, query } = props);
  maxQueryLength = props.maxQueryLength;
  const guildId = SelectedGuildStore.getGuildId();
  const channelId = SelectedChannelStore.getChannelId(guildId);
  const obj2 = _mod9226;
  const tmp6 = results[obj2.findNextSelectedResult(obj2, _mod9226.FindResultDirections.DOWN, -1, results)];
  const obj3 = ValidationUtilsDefault;
  const isEmailResult = obj3.isEmail(query);
  const obj4 = ValidationUtilsDefault;
  const isPhoneNumberResult = obj4.isPhoneNumber(query);
  const obj5 = ValidationUtilsDefault;
  const isUserTagLikeResult = obj5.isUserTagLike(query);
  let tmp11 = null != channelId;
  if (tmp11) {
    tmp11 = isStaticChannelRoute(channelId);
  }
  let tmp13;
  if (!tmp11) {
    tmp13 = channelId;
  }
  const obj6 = { current_channel_id: tmp13, current_channel_static_route: tmp14, current_guild_id: guildId, is_tab_picker: flag, query_mode: queryMode, query_length: query.length, max_query_length: maxQueryLength, is_email_like: isEmailResult, is_phone_like: isPhoneNumberResult, is_username_like: isUserTagLikeResult, query: tmp15, top_result_type: tmp16, top_result_score: score1, num_results_total: QuickSwitcherStore.getResultTotals(), num_results_users: QuickSwitcherStore.getResultTotals(_mod9226.AutocompleterResultTypes.USER), num_results_text_channels: QuickSwitcherStore.getResultTotals(_mod9226.AutocompleterResultTypes.TEXT_CHANNEL), num_results_voice_channels: QuickSwitcherStore.getResultTotals(_mod9226.AutocompleterResultTypes.VOICE_CHANNEL), num_results_guilds: QuickSwitcherStore.getResultTotals(_mod9226.AutocompleterResultTypes.GUILD), num_results_group_dms: QuickSwitcherStore.getResultTotals(_mod9226.AutocompleterResultTypes.GROUP_DM) };
  tmp14 = undefined;
  if (tmp11) {
    tmp14 = channelId;
  }
  if (queryMode == null) {
    queryMode = "GENERAL";
  }
  tmp15 = null;
  if (!isEmailResult) {
    tmp15 = null;
    if (!isPhoneNumberResult) {
      tmp15 = null;
      if (!isUserTagLikeResult) {
        tmp15 = query;
      }
    }
  }
  tmp16 = null;
  if (null != tmp6) {
    let type;
    if (tmp6.type === _mod9226.AutocompleterResultTypes.IN_APP_NAVIGATION) {
      type = `${tmp6.type}_${tmp6.record.type}`;
    } else {
      type = tmp6.type;
    }
    tmp16 = type;
  }
  score1 = null;
  if (null != tmp6) {
    score1 = tmp6.score;
  }
  if (null != channelId) {
    const channel = ChannelStore.getChannel(channelId);
    let type1 = null;
    if (null != channel) {
      type1 = channel.type;
    }
    obj6.current_channel_type = type1;
  }
  if (null != score) {
    ({ type: type3, record } = score);
    let tmp21 = null;
    score = score.score;
    if (null != score) {
      let type2;
      if (score.type === _mod9226.AutocompleterResultTypes.IN_APP_NAVIGATION) {
        type2 = `${score.type}_${score.record.type}`;
      } else {
        type2 = score.type;
      }
      tmp21 = type2;
    }
    obj6.selected_type = tmp21;
    obj6.selected_score = score;
    obj6.selected_index = results.indexOf(score);
    if (_mod9226.AutocompleterResultTypes.GUILD === type3) {
      obj6.selected_guild_id = record.id;
    } else {
      if (_mod9226.AutocompleterResultTypes.TEXT_CHANNEL !== type3) {
        if (_mod9226.AutocompleterResultTypes.VOICE_CHANNEL !== type3) {
          if (_mod9226.AutocompleterResultTypes.GROUP_DM === type3) {
            obj6.selected_channel_id = record.id;
          } else if (_mod9226.AutocompleterResultTypes.USER === type3) {
            obj6.selected_user_id = record.id;
          }
        }
      }
      if (record instanceof ChannelRecordBase) {
        let guild_id = null;
        if (null != record.guild_id) {
          guild_id = record.guild_id;
        }
        obj6.selected_guild_id = guild_id;
      }
      obj6.selected_channel_id = record.id;
    }
  }
  const tmp7Result = AnalyticsUtilsDefault;
  tmp7Result.track(QUICKSWITCHER_RESULT_SELECTED, obj6);
}
function show() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "KEYBIND";
  }
  let str2 = arg1;
  if (arg1 === undefined) {
    str2 = "";
  }
  obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const isTabPicker = obj.isTabPicker;
  if (!QuickSwitcherStore.isOpen()) {
    const guildId = SelectedGuildStore.getGuildId();
    const channelId = SelectedChannelStore.getChannelId(guildId);
    let tmp6;
    if (null != channelId) {
      const channel = ChannelStore.getChannel(channelId);
      let type = null;
      if (null != channel) {
        type = channel.type;
      }
      tmp6 = type;
    }
    const obj3 = { source: str, current_guild_id: guildId, current_channel_id: channelId, current_channel_type: tmp6 };
    const obj2 = AnalyticsUtilsDefault;
    obj2.track(constants.QUICKSWITCHER_OPENED, obj3);
  }
  const obj4 = { type: "QUICKSWITCHER_SHOW", isTabPicker };
  const dispatch = DispatcherDefault.dispatch;
  DispatcherDefault;
  const merged = Object.assign(getQuickSwitcherOptions(str2));
  dispatch(obj4);
}
function switchToResult(record) {
  let QUICK_SWITCHER;
  let QUICK_SWITCHER2;
  let items;
  let items1;
  let obj10;
  let obj4;
  let obj6;
  let type;
  function openInviteFromQuickSwitcher() {
    return obj(...arguments);
  }
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, record, QuickSwitcherStore.isTabPicker());
  obj = DispatcherDefault;
  obj.dispatch({ type: "QUICKSWITCHER_HIDE" });
  ({ type, record } = record);
  const obj2 = { page: constants2.QUICK_SWITCHER };
  if (_mod9226.AutocompleterResultTypes.GUILD === type) {
    const tmp5Result = transitionToGuild;
    tmp5Result.transitionToGuild(record.id, { navigationReplace: true });
  } else if (_mod9226.AutocompleterResultTypes.TEXT_CHANNEL === type) {
    const channel = ChannelStore.getChannel(record.id);
    if (null != channel) {
      const id4 = channel.id;
      const obj3 = { state: obj4, navigationReplace: true };
      obj4 = { analyticsSource: obj2 };
      const tmp5Result16 = ChannelTabsActionCreators;
      if (tmp5Result16.switchToOpenChannelTab(id4, "quick_switcher", obj3)) {
        const activeTab = ChannelTabsStore.getActiveTab();
        let kind;
        if (activeTab != null) {
          kind = activeTab.kind;
        }
        if ("channel" === kind) {
          const guildId = activeTab.guildId;
        }
      } else {
        const tmp5Result17 = transitionToChannel;
        const result = tmp5Result17.transitionToChannelFromDirectNavigation(id4, obj3);
      }
    }
  } else if (_mod9226.AutocompleterResultTypes.VOICE_CHANNEL === type) {
    const channel1 = ChannelStore.getChannel(record.id);
    if (null != channel1) {
      if (flag) {
        const tmp2Result = ChannelRTCActionCreatorsDefault;
        tmp2Result.updateChatOpen(record.id, true);
      } else {
        const tmp2Result7 = SelectedChannelActionCreatorsDefault;
        const voiceChannel = tmp2Result7.selectVoiceChannel(record.id);
        const tmp5Result18 = ChannelTabsActionCreators;
        tmp5Result18.showCallViewOnJoin(record.id);
      }
      const id3 = channel1.id;
      const obj5 = { state: obj6, navigationReplace: true };
      obj6 = { analyticsSource: obj2 };
      const tmp5Result19 = ChannelTabsActionCreators;
      if (tmp5Result19.switchToOpenChannelTab(id3, "quick_switcher", obj5)) {
        const activeTab1 = ChannelTabsStore.getActiveTab();
        let kind1;
        if (activeTab1 != null) {
          kind1 = activeTab1.kind;
        }
        if ("channel" === kind1) {
          const guildId2 = activeTab1.guildId;
        }
      } else {
        const tmp5Result20 = transitionToChannel;
        const result1 = tmp5Result20.transitionToChannelFromDirectNavigation(id3, obj5);
      }
    }
  } else if (_mod9226.AutocompleterResultTypes.USER === type) {
    const dMFromUserId = ChannelStore.getDMFromUserId(record.id);
    if (null == dMFromUserId) {
      const channel2 = obj13.getChannel(dMFromUserId);
      let result2 = null != channel2;
      if (result2) {
        const tmp5Result21 = useGuildIdForChannelRoute;
        result2 = tmp5Result21.shouldOpenInFavoritesGuild(channel2, "QuickSwitcher");
      }
      if (result2) {
        const tmp5Result22 = router_utils;
        tmp5Result22.transitionTo(closure_19.CHANNEL(gesture, channel2.id), { openChannel: true, navigationReplace: true });
      } else {
        const obj7 = { recipientIds: items, location: "Quickswitcher" };
        items = [record.id];
        const tmp2Result8 = ChannelActionCreatorsDefault;
        tmp2Result8.openPrivateChannel(obj7);
      }
      const tmp2Result9 = DimensionActionCreatorsDefault;
      const tmp39 = result2 ? gesture : map1;
      tmp2Result9.channelListScrollTo(tmp39, ChannelStore.getDMFromUserId(record.id));
    } else {
      ChannelTabsActionCreators;
    }
  } else if (_mod9226.AutocompleterResultTypes.GROUP_DM === type) {
    let result3;
    const id2 = record.id;
    const obj8 = { navigationReplace: true };
    const tmp5Result24 = ChannelTabsActionCreators;
    if (tmp5Result24.switchToOpenChannelTab(id2, "quick_switcher", obj8)) {
      const activeTab2 = ChannelTabsStore.getActiveTab();
      let kind2;
      if (activeTab2 != null) {
        kind2 = activeTab2.kind;
      }
      let guildId1;
      if ("channel" === kind2) {
        guildId1 = activeTab2.guildId;
      }
      result3 = guildId1;
    } else {
      const tmp5Result25 = transitionToChannel;
      result3 = tmp5Result25.transitionToChannelFromDirectNavigation(id2, obj8);
    }
    const channelListScrollTo = DimensionActionCreatorsDefault.channelListScrollTo;
    DimensionActionCreatorsDefault;
    if (result3 == null) {
      result3 = map1;
    }
    channelListScrollTo(result3, record.id);
  } else if (_mod9226.AutocompleterResultTypes.APPLICATION === type) {
    const activeLibraryApplication = LibraryApplicationStore.getActiveLibraryApplication(record.id);
    const id = record.id;
    ({ QUICK_SWITCHER, QUICK_SWITCHER: QUICK_SWITCHER2 } = authStore4);
    const resolved = Promise.resolve();
  } else if (_mod9226.AutocompleterResultTypes.GAME_PROFILE === type) {
    const obj9 = { gameId: record.id, gameProfileModalChecks: obj10, source: GameProfileAnalyticUtils.GameProfileSources.QuickSwitcher };
    obj10 = { shouldOpenGameProfile: true, gameId: record.id };
    const openGameProfileModal = GameProfileActionCreatorsDefault.openGameProfileModal;
    GameProfileActionCreatorsDefault;
    openGameProfileModal(obj9);
  } else if (_mod9226.AutocompleterResultTypes.LINK === type) {
    if (null != record.inviteCode) {
      openInviteFromQuickSwitcher(record.inviteCode);
    } else {
      const tmp5Result26 = safeTransitionTo;
      const result4 = tmp5Result26.safeTransitionToForDirectNavigation(record.path, { navigationReplace: true });
    }
  } else if (_mod9226.AutocompleterResultTypes.IN_APP_NAVIGATION === type) {
    if (record.record.type !== InAppNavigationType.SETTINGS) {
      if (record.record.type === InAppNavigationType.PLAYGROUND) {
        PlaygroundAccessExperiment;
      } else if (record.record.type === InAppNavigationType.SHOP_ORBS_TAB) {
        const obj11 = { tab: CollectibleShopTab.ORBS, analyticsLocations: items1, analyticsSource: AnalyticsLocationDefault.QUICK_SWITCHER };
        const openCollectiblesShop = CollectiblesActionCreators.openCollectiblesShop;
        items1 = [];
        CollectiblesActionCreators;
        items1[0] = AnalyticsLocationDefault.QUICK_SWITCHER;
        openCollectiblesShop(obj11);
      } else {
        if (record.record.type !== InAppNavigationType.CONJURE_PROJECT) {
          if (record.record.type !== InAppNavigationType.CONJURE_HOME) {
            safeTransitionToDefault(record.path, { navigationReplace: true });
          }
        }
        if (record.record.type === InAppNavigationType.CONJURE_PROJECT) {
          let path;
          if (null != record.record.projectId) {
            const tmp5Result29 = conjureServerProject;
            path = tmp5Result29.conjureProjectRoute(record.record.projectId);
          }
          const tmp5Result30 = router_utils;
          tmp5Result30.transitionTo(path, { navigationReplace: true });
        }
        path = record.record.path;
      }
    }
  }
  const obj12 = { type: "QUICKSWITCHER_SWITCH_TO", result: record };
  const tmp2Result12 = DispatcherDefault;
  tmp2Result12.dispatch(obj12);
}
let obj = function _openInviteFromQuickSwitcher() {
  obj = _asyncToGenerator(async (code) => {
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj4;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let invite;
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              closure_1 = tmp;
              invite = undefined;
              c3 = 1;
              c4 = 1;
              const obj5 = { value: obj4.resolveInvite(code, "Quick Switcher"), done: false };
              obj4 = InstantInviteActionCreatorsDefault;
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            invite = value.invite;
            if (null != invite) {
              const obj7 = { type: "INVITE_MODAL_OPEN", invite, code, context: closure_130_15.APP };
              obj = closure_130_1(closure_130_2[16]);
              obj.dispatch(obj7);
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp19) {
          c4 = 3;
          throw tmp19;
        }
      }
    })();
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
let InAppNavigationType = InAppNavigationRecord.InAppNavigationType;
const ChannelRecordBase = ChannelRecord.ChannelRecordBase;
({ Layers, ME: map1, FAVORITES: closure_14, AppContext: closure_15, AnalyticEvents: closure_16, AnalyticsLocations: closure_17, AnalyticsPages: closure_18, Routes: closure_19 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const CollectibleShopTab = CollectiblesShopConstants.CollectibleShopTab;
obj = {};
obj[_mod9226.AutocompleterQuerySymbols.USER] = _mod9226.AutocompleterResultTypes.USER;
obj[_mod9226.AutocompleterQuerySymbols.TEXT_CHANNEL] = _mod9226.AutocompleterResultTypes.TEXT_CHANNEL;
obj[_mod9226.AutocompleterQuerySymbols.VOICE_CHANNEL] = _mod9226.AutocompleterResultTypes.VOICE_CHANNEL;
obj[_mod9226.AutocompleterQuerySymbols.GUILD] = _mod9226.AutocompleterResultTypes.GUILD;
obj[_mod9226.AutocompleterQuerySymbols.GAME_PROFILE] = _mod9226.AutocompleterResultTypes.GAME_PROFILE;
let closure_22 = freeze(obj);
const USER = _mod9226.AutocompleterQuerySymbols.USER;
const TEXT_CHANNEL = _mod9226.AutocompleterQuerySymbols.TEXT_CHANNEL;
const VOICE_CHANNEL = _mod9226.AutocompleterQuerySymbols.VOICE_CHANNEL;
const regExp = new RegExp("^" + USER + "|" + TEXT_CHANNEL + "|" + VOICE_CHANNEL + "|\\" + _mod9226.AutocompleterQuerySymbols.GUILD + "|\\" + _mod9226.AutocompleterQuerySymbols.GAME_PROFILE);
let items = [, , ];
({ SETTINGS: arr[0], PLAYGROUND: arr[1], SHOP_ORBS_TAB: arr[2] } = InAppNavigationType);
const set = new Set(items);
let result = size.fileFinishedImporting("modules/quickswitcher/QuickSwitcherActionCreators.tsx");

export { getQuickSwitcherOptions };
export function trackOpen(source) {
  if (!QuickSwitcherStore.isOpen()) {
    const guildId = SelectedGuildStore.getGuildId();
    const channelId = SelectedChannelStore.getChannelId(guildId);
    let tmp6;
    if (null != channelId) {
      const channel = ChannelStore.getChannel(channelId);
      let type = null;
      if (null != channel) {
        type = channel.type;
      }
      tmp6 = type;
    }
    const obj2 = { source, current_guild_id: guildId, current_channel_id: channelId, current_channel_type: tmp6 };
    obj = AnalyticsUtilsDefault;
    obj.track(constants.QUICKSWITCHER_OPENED, obj2);
  }
}
export { trackClose };
export { show };
export function hide() {
  trackClose(constants.QUICKSWITCHER_CLOSED, undefined, QuickSwitcherStore.isTabPicker());
  obj = DispatcherDefault;
  obj.dispatch({ type: "QUICKSWITCHER_HIDE" });
}
export function toggle() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "KEYBIND";
  }
  if (QuickSwitcherStore.isTabPicker()) {
    trackClose(constants.QUICKSWITCHER_CLOSED, undefined, QuickSwitcherStore.isTabPicker());
    const obj3 = DispatcherDefault;
    obj3.dispatch({ type: "QUICKSWITCHER_HIDE" });
    show(str);
  } else if (QuickSwitcherStore.isOpen()) {
    trackClose(constants.QUICKSWITCHER_CLOSED, undefined, QuickSwitcherStore.isTabPicker());
    const obj2 = DispatcherDefault;
    obj2.dispatch({ type: "QUICKSWITCHER_HIDE" });
  } else {
    show(str);
  }
}
export function search(arg0) {
  const dispatch = DispatcherDefault.dispatch;
  obj = { type: "QUICKSWITCHER_SEARCH" };
  DispatcherDefault;
  const merged = Object.assign(getQuickSwitcherOptions(arg0));
  dispatch(obj);
}
export function selectResult(selectedIndex) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUICKSWITCHER_SELECT", selectedIndex };
  obj.dispatch(obj2);
}
export const SPECIAL_IN_APP_NAVIGATION_TYPES = set;
export { switchToResult };
export function switchToResultInNewTab(type) {
  let closure_3;
  let closure_5;
  let result;
  _require = type;
  obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let str = obj.source;
  if (str === undefined) {
    str = "quick_switcher";
  }
  let prop = obj.newTabPickerSelection;
  if (prop === undefined) {
    prop = null;
  }
  _asyncToGenerator = undefined;
  let record2;
  InAppNavigationType = undefined;
  let path;
  type = type.type;
  const tmp3 = _require;
  let tmp4 = prop;
  if (require("module_9226").AutocompleterResultTypes.TEXT_CHANNEL !== type) {
    if (tmp3(tmp4[13]).AutocompleterResultTypes.VOICE_CHANNEL !== type) {
      if (tmp3(tmp4[13]).AutocompleterResultTypes.GROUP_DM !== type) {
        if (tmp3(tmp4[13]).AutocompleterResultTypes.DM !== type) {
          if (tmp3(tmp4[13]).AutocompleterResultTypes.USER === type) {
            trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, type, QuickSwitcherStore.isTabPicker());
            let obj4 = str(tmp4[16]);
            obj4.dispatch({ type: "QUICKSWITCHER_HIDE" });
            let obj5 = str(tmp4[16]);
            let obj2 = { type: "QUICKSWITCHER_SWITCH_TO", result: type };
            obj5.dispatch(obj2);
            const tmp3Result = tmp3(tmp4[33]);
            if (tmp3Result.ensureRoomForChannelTab()) {
              _asyncToGenerator = path.getActiveTabId();
              const promise = (async (arg0, value) => {
                let c2;
                let closure_0;
                let closure_1;
                let items;
                if (c3 === 2) {
                  c3 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp3 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "JSON", done: null };
                  }
                } else {
                  try {
                    let tmp4;
                    c3 = 2;
                    if (0 === prop) {
                      if (arg0 === 1) {
                        c3 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        tmp4 = undefined;
                        const obj5 = { recipientIds: items, location: "Quickswitcher", navigateToChannel: false };
                        items = [tmp4.record.id];
                        const obj4 = tmp(prop[24]);
                        prop = 1;
                        c3 = 1;
                        const obj6 = { value: obj4.openPrivateChannel(obj5), done: false };
                        return obj6;
                      }
                    } else if (arg0 === 1) {
                      c3 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c3 = 3;
                      const obj7 = { value, done: true };
                      return obj7;
                    } else {
                      tmp4 = value;
                      obj = tmp4(prop[17]);
                      const obj8 = { sourceTabId: closure_129_3, newTabPickerSelection: closure_129_2 };
                      obj.openChannelTabActive(tmp4, null, closure_129_1, obj8);
                      c3 = 3;
                      return { value: "JSON", done: null };
                    }
                  } catch (tmp20) {
                    c3 = 3;
                    throw tmp20;
                  }
                }
              })();
              promise.catch(() => {

              });
            }
          } else {
            function navigateInNewTab(path, fn) {
              obj = TabsExperiment;
              if (obj.getTabsExperimentEnabled("switchToResultInNewTab")) {
                trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, result, QuickSwitcherStore.isTabPicker());
                const obj2 = DispatcherDefault;
                obj2.dispatch({ type: "QUICKSWITCHER_HIDE" });
                const obj4 = { type: "QUICKSWITCHER_SWITCH_TO", result };
                const obj3 = DispatcherDefault;
                obj3.dispatch(obj4);
                const tmpResult = showChannelTabLimitToast;
                if (tmpResult.ensureRoomForChannelTab()) {
                  if (0 !== ChannelTabsStore.getTabs().length) {
                    const tmpResult4 = ChannelTabRoutes;
                    let tabLocationForPath = tmpResult4.getTabLocationForPath(path);
                    if (tabLocationForPath == null) {
                      const tmpResult5 = ChannelTabRoutes;
                      tabLocationForPath = tmpResult5.getFriendsTabLocation();
                    }
                    const tmpResult6 = ChannelTabsActionCreators;
                    if (tmpResult6.openTabWithoutHistory(tabLocationForPath, str, prop)) {
                      fn();
                    }
                  } else {
                    fn();
                  }
                }
              } else {
                switchToResult(result);
              }
            }
            if (tmp3(tmp4[13]).AutocompleterResultTypes.GUILD === type) {
              const CHANNEL = closure_19.CHANNEL;
              let items = [type.record.id];
              const tmp3Result5 = tmp3(tmp4[36]);
              HermesBuiltin.arraySpread(items, tmp3Result5.getGuildTransitionRoute(type.record.id), 1);
              const tmp20 = CHANNEL;
              navigateInNewTab(HermesBuiltin.apply(CHANNEL, items, closure_19), () => {
                obj = transitionToGuild;
                return obj.transitionToGuild(result.record.id, { navigationReplace: true });
              });
            } else if (tmp3(tmp4[13]).AutocompleterResultTypes.LINK === type) {
              record2 = type.record;
              if (null != record2.inviteCode) {
                switchToResult(type);
              } else {
                navigateInNewTab(record2.path, () => {
                  obj = safeTransitionTo;
                  return obj.safeTransitionToForDirectNavigation(record2.path, { navigationReplace: true });
                });
              }
            } else if (tmp3(tmp4[13]).AutocompleterResultTypes.IN_APP_NAVIGATION === type) {
              if (set.has(type.record.type)) {
                switchToResult(type);
              } else {
                const record = type.record;
                InAppNavigationType = record.type === InAppNavigationType.CONJURE_PROJECT || record.type === tmp8.CONJURE_HOME;
                if (record.type === InAppNavigationType.CONJURE_PROJECT) {
                  if (null != record.projectId) {
                    const tmp3Result6 = tmp3(tmp4[32]);
                    path = tmp3Result6.conjureProjectRoute(record.projectId);
                  }
                  navigateInNewTab(path, () => {
                    let transitionToResult;
                    const tmp = closure_5;
                    if (tmp) {
                      obj = router_utils;
                      transitionToResult = obj.transitionTo(path, { navigationReplace: true });
                    } else {
                      transitionToResult = safeTransitionToDefault(path, { navigationReplace: true });
                    }
                    return transitionToResult;
                  });
                }
                path = record.path;
              }
            } else {
              switchToResult(type);
            }
          }
        }
      }
    }
  }
  const channel = ChannelStore.getChannel(type.record.id);
  if (null == channel) {
    switchToResult(type);
  } else {
    const id = channel.id;
    let guildId = channel.getGuildId();
    if (guildId == null) {
      guildId = null;
    }
    trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, type, QuickSwitcherStore.isTabPicker());
    const obj9 = str(tmp4[16]);
    obj9.dispatch({ type: "QUICKSWITCHER_HIDE" });
    let obj3 = { type: "QUICKSWITCHER_SWITCH_TO", result: type };
    const obj10 = str(tmp4[16]);
    obj10.dispatch(obj3);
    const tmp3Result7 = tmp3(tmp4[33]);
    if (tmp3Result7.ensureRoomForChannelTab()) {
      let obj6 = { newTabPickerSelection: prop };
      const tmp3Result8 = tmp3(tmp4[17]);
      tmp3Result8.openChannelTabActive(id, guildId, str, obj6);
    }
  }
}
