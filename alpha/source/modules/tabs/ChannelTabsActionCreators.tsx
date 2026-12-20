// Module ID: 14128
// Function ID: 14129
// Name: ChannelTabsActionCreators
// Dependencies: [5151, 5478, 5241, 5203, 12787, 6167, 1391, 14125, 1071, 5871, 1100, 5867, 14127, 14126, 5502, 5687, 572, 2]
// Exports: closeChannelTab, closeOtherChannelTabs, cycleChannelTab, moveChannelTab, navigateActiveTabHistory, navigateToRoute, openChannelTab, openChannelTabActive, openFriendsTabActive, openTabInBackground, openTabWithoutHistory, reopenClosedChannelTab, saveTabScrollPosition, setChannelTabPinned, showCallViewOnJoin, switchToOpenChannelTab

// Module 14128 (ChannelTabsActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import router_utils from "router_utils" /* 1100 */;
import FavoritesUtils from "FavoritesUtils" /* 5502 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5687 */;
import transitionToChannel from "transitionToChannel" /* 5867 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5871 */;
import ChannelTabRoutes from "ChannelTabRoutes" /* 14126 */;
import TabsExperiment from "TabsExperiment" /* 14127 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import ReadStateStore from "ReadStateStore" /* 5478 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import TypingStore from "TypingStore" /* 12787 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6167 */;
import UserStore from "UserStore" /* 1391 */;
import ChannelTabsStore from "ChannelTabsStore" /* 14125 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, navigation, obj;

let closure_12;
let unpackModuleId;
const f108506 = (pinned) => pinned.pinned;
function navigateTabToChannel(channelId, guildId, arg2) {
  let obj4;
  obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.openVoiceChat;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = obj.isTabSwitch;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const transitionExtras = obj.transitionExtras;
  const channel = ChannelStore.getChannel(channelId);
  if (flag) {
    flag = !flag2;
  }
  if (flag) {
    flag = null != channel;
  }
  if (flag) {
    flag = channel.isGuildVocal();
  }
  if (flag) {
    const obj3 = ChannelRTCActionCreatorsDefault;
    obj3.updateChatOpen(channelId, true);
  }
  let tmp5 = transitionExtras;
  if (flag2) {
    const obj2 = { state: obj4 };
    const merged = Object.assign(transitionExtras);
    let state;
    if (transitionExtras != null) {
      state = transitionExtras.state;
    }
    obj4 = { restoreSavedScroll: true };
    const merged1 = Object.assign(state);
    tmp5 = obj2;
  }
  if (null != guildId) {
    const transitionTo = router_utils.transitionTo;
    const obj5 = { openChannel: true };
    router_utils;
    const CHANNELResult = authStore2.CHANNEL(guildId, channelId);
    const merged2 = Object.assign(tmp5);
    transitionTo(CHANNELResult, obj5);
  } else {
    const obj6 = transitionToChannel;
    obj6.transitionToChannel(channelId, tmp5);
  }
}
function navigateToTabLocation(activeTab, arg1) {
  let obj3;
  obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  if ("route" === activeTab.kind) {
    const isTabSwitch = obj.isTabSwitch;
    const transitionExtras = obj.transitionExtras;
    let tmp7 = transitionExtras;
    const tmp3 = undefined !== isTabSwitch && isTabSwitch;
    const transitionTo = router_utils.transitionTo;
    const routePath = activeTab.routePath;
    router_utils;
    if (tmp3) {
      const obj2 = { state: obj3 };
      const merged = Object.assign(transitionExtras);
      let state;
      if (transitionExtras != null) {
        state = transitionExtras.state;
      }
      obj3 = { restoreSavedScroll: true };
      const merged1 = Object.assign(state);
      tmp7 = obj2;
    }
    transitionTo(routePath, tmp7);
  } else {
    navigateTabToChannel(activeTab.channelId, activeTab.guildId, obj);
  }
}
function getTabProperties(nextResult) {
  let channelId;
  let channelTabPageName;
  let guildId;
  const tabs = ChannelTabsStore.getTabs();
  obj = { tab_kind: nextResult.kind, tab_route: channelTabPageName, channel_id: channelId, guild_id: guildId, tab_count: tabs.length, pinned_tab_count: tabs.filter(f108506).length };
  channelTabPageName = null;
  if ("route" === nextResult.kind) {
    const obj2 = ChannelTabRoutes;
    channelTabPageName = obj2.getChannelTabPageName(nextResult.routePath);
  }
  channelId = null;
  if ("channel" === nextResult.kind) {
    channelId = nextResult.channelId;
  }
  guildId = null;
  if ("channel" === nextResult.kind) {
    guildId = null;
    const obj3 = FavoritesUtils;
    if (!obj3.isFavoritesGuildId(nextResult.guildId)) {
      guildId = nextResult.guildId;
    }
  }
  return obj;
}
function getTabClickActivity(kind) {
  if ("channel" !== kind.kind) {
    return { mention_count: 0, had_unread_dot: false, had_typing_indicator: false };
  } else {
    const mentionCount = ReadStateStore.getMentionCount(kind.channelId);
    let hasUnreadResult = 0 === mentionCount;
    let tmp9 = hasUnreadResult;
    const result = UserGuildSettingsStore.isGuildOrCategoryOrChannelMuted(kind.guildId, kind.channelId);
    const obj2 = ReadStateStore;
    if (hasUnreadResult) {
      let id;
      const channelId = kind.channelId;
      const currentUser = UserStore.getCurrentUser();
      if (currentUser != null) {
        id = currentUser.id;
      }
      let flag = false;
      const keys = Object.keys();
      if (keys !== undefined) {
        flag = false;
        while (keys[tmp] !== undefined) {
          let user = UserStore.getUser(tmp7);
          if (null == user) {
            continue;
          } else {
            if (user.id === id) {
              continue;
            } else {
              flag = true;
              if (!RelationshipStore.isBlockedOrIgnored(user.id)) {
                break;
              }
            }
            continue;
          }
          continue;
        }
      }
      tmp9 = flag;
    }
    obj = { mention_count: mentionCount, had_unread_dot: hasUnreadResult, had_typing_indicator: tmp9 };
    if (hasUnreadResult) {
      hasUnreadResult = !tmp9;
    }
    if (hasUnreadResult) {
      hasUnreadResult = !result;
    }
    if (hasUnreadResult) {
      hasUnreadResult = obj2.hasUnread(kind.channelId);
    }
    return obj;
  }
}
function trackChannelTabOpened(activeTab, arg1) {
  let focused;
  let isNewTab;
  let method;
  let newTabPickerSelection;
  let obj5;
  let resultIndex;
  let section;
  let closure_0 = activeTab;
  ({ method, newTabPickerSelection } = arg1);
  ({ isNewTab, focused } = arg1);
  if (newTabPickerSelection === undefined) {
    newTabPickerSelection = null;
  }
  const tabs = ChannelTabsStore.getTabs();
  obj = { friends: 0, shop: 0, quests: 0, nitro: 0, conjure: 0, other: 0 };
  const iter = tabs[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if ("route" === nextResult.kind) {
      let obj3 = ChannelTabRoutes;
      let channelTabPageName = obj3.getChannelTabPageName(tmp2.routePath);
      obj[channelTabPageName] = obj[channelTabPageName] + 1;
    }
    continue;
  }
  const obj2 = { method, is_new_tab: isNewTab, focused, tab_index: tabs.findIndex((id) => id.id === id.id), is_pinned: activeTab.pinned, new_tab_section: section, new_tab_result_index: resultIndex };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const CHANNEL_TAB_OPENED = unpackModuleId.CHANNEL_TAB_OPENED;
  AppAnalyticsUtilsDefault;
  const merged = Object.assign(getTabProperties(activeTab));
  ({ friends: obj4.friends_tab_count, shop: obj4.shop_tab_count, quests: obj4.quests_tab_count, nitro: obj4.nitro_tab_count, conjure: obj4.conjure_tab_count, other: obj4.other_page_tab_count } = obj);
  section = undefined;
  if (newTabPickerSelection != null) {
    section = newTabPickerSelection.section;
  }
  if (section == null) {
    section = null;
  }
  resultIndex = undefined;
  if (newTabPickerSelection != null) {
    resultIndex = newTabPickerSelection.resultIndex;
  }
  if (resultIndex == null) {
    resultIndex = null;
  }
  if ("tab_click" === method) {
    obj5 = getTabClickActivity(activeTab);
  } else {
    obj5 = { mention_count: null, had_unread_dot: null, had_typing_indicator: null };
  }
  const merged1 = Object.assign(obj5);
  trackWithMetadata(CHANNEL_TAB_OPENED, obj2);
}
function dispatchOpenTab(location, reopen_closed_tab, prop) {
  let obj4;
  let tmp = prop;
  if (prop === undefined) {
    tmp = null;
  }
  let tabs2;
  if (null == ChannelTabsStore.getActiveTab()) {
    const _location = location.location;
    const obj2 = {};
    if ("route" === _location.kind) {
      const isTabSwitch = obj2.isTabSwitch;
      const transitionExtras = obj2.transitionExtras;
      let tmp12 = transitionExtras;
      const tmp8 = undefined !== isTabSwitch && isTabSwitch;
      const transitionTo = router_utils.transitionTo;
      const routePath = _location.routePath;
      router_utils;
      if (tmp8) {
        const obj3 = { state: obj4 };
        const merged = Object.assign(transitionExtras);
        let state;
        if (transitionExtras != null) {
          state = transitionExtras.state;
        }
        obj4 = { restoreSavedScroll: true };
        const merged1 = Object.assign(state);
        tmp12 = obj3;
      }
      transitionTo(routePath, tmp12);
    } else {
      navigateTabToChannel(_location.channelId, _location.guildId, obj2);
    }
    return null;
  } else {
    tabs2 = obj.getTabs();
    const obj6 = DispatcherDefault;
    obj6.dispatch(location);
    const tabs = obj.getTabs();
    const found = tabs.find((item) => !closure_0.includes(item));
    let tmp5 = null;
    if (null != found) {
      const obj5 = { method: reopen_closed_tab, isNewTab: true, focused: ChannelTabsStore.getActiveTabId() === found.id, newTabPickerSelection: tmp };
      trackChannelTabOpened(found, obj5);
      tmp5 = found;
    }
    return tmp5;
  }
}
function selectChannelTab(id, keyboard_cycle, arg2) {
  let obj7;
  let closure_0 = id;
  obj = arg2;
  if (arg2 === undefined) {
    obj = closure_13;
  }
  const tabs = ChannelTabsStore.getTabs();
  const found = tabs.find((id) => id.id === closure_0);
  const tmp2 = null != found && ChannelTabsStore.getActiveTabId() !== id;
  if (tmp2) {
    const obj4 = { type: "CHANNEL_TABS_SET_ACTIVE", tabId: found.id };
    const obj3 = DispatcherDefault;
    obj3.dispatch(obj4);
    const obj5 = { method: keyboard_cycle, isNewTab: false, focused: true };
    trackChannelTabOpened(found, obj5);
    if (obj === undefined) {
      obj = {};
    }
    if ("route" === found.kind) {
      const isTabSwitch = obj.isTabSwitch;
      const transitionExtras = obj.transitionExtras;
      let tmp14 = transitionExtras;
      const tmp11 = undefined !== isTabSwitch && isTabSwitch;
      const transitionTo = router_utils.transitionTo;
      const routePath = found.routePath;
      router_utils;
      if (tmp11) {
        const obj6 = { state: obj7 };
        const merged = Object.assign(transitionExtras);
        let state;
        if (transitionExtras != null) {
          state = transitionExtras.state;
        }
        obj7 = { restoreSavedScroll: true };
        const merged1 = Object.assign(state);
        tmp14 = obj6;
      }
      transitionTo(routePath, tmp14);
    } else {
      navigateTabToChannel(found.channelId, found.guildId, obj);
    }
  }
}
function trackChannelTabPinToggled(found1, source) {
  let channelId;
  let channelTabPageName;
  let guildId;
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const CHANNEL_TAB_PIN_TOGGLED = unpackModuleId.CHANNEL_TAB_PIN_TOGGLED;
  AppAnalyticsUtilsDefault;
  const tabs = ChannelTabsStore.getTabs();
  obj = { tab_kind: found1.kind, tab_route: channelTabPageName, channel_id: channelId, guild_id: guildId, tab_count: tabs.length, pinned_tab_count: tabs.filter(f108506).length };
  channelTabPageName = null;
  if ("route" === found1.kind) {
    const obj2 = ChannelTabRoutes;
    channelTabPageName = obj2.getChannelTabPageName(found1.routePath);
  }
  channelId = null;
  if ("channel" === found1.kind) {
    channelId = found1.channelId;
  }
  guildId = null;
  if ("channel" === found1.kind) {
    guildId = null;
    const obj3 = FavoritesUtils;
    if (!obj3.isFavoritesGuildId(found1.guildId)) {
      guildId = found1.guildId;
    }
  }
  const obj4 = { source, pinned: found1.pinned };
  const merged = Object.assign(obj);
  trackWithMetadata(CHANNEL_TAB_PIN_TOGGLED, obj4);
}
({ AnalyticEvents: unpackModuleId, Routes: closure_12 } = Constants);
let closure_13 = { isTabSwitch: true };
const TabHistoryNavResult = { Passthrough: "passthrough", Noop: "noop", Navigated: "navigated" };
let result = size.fileFinishedImporting("modules/tabs/ChannelTabsActionCreators.tsx");

export function showCallViewOnJoin(id) {
  obj = TabsExperiment;
  let tabsExperimentEnabled = obj.getTabsExperimentEnabled("showCallViewOnJoin");
  if (tabsExperimentEnabled) {
    const channel = ChannelStore.getChannel(id);
    let isGuildVocalResult;
    if (channel != null) {
      isGuildVocalResult = channel.isGuildVocal();
    }
    tabsExperimentEnabled = true === isGuildVocalResult;
  }
  if (tabsExperimentEnabled) {
    const obj3 = ChannelRTCActionCreatorsDefault;
    obj3.updateChatOpen(id, false);
  }
}
export { trackChannelTabOpened };
export function openChannelTab(channelId, guildId, reopen_closed_tab) {
  let activeTabId = arg3;
  if (arg3 === undefined) {
    activeTabId = ChannelTabsStore.getActiveTabId();
  }
  const location = { kind: "channel", channelId, guildId };
  if (activeTabId === undefined) {
    activeTabId = ChannelTabsStore.getActiveTabId();
  }
  dispatchOpenTab({ type: "CHANNEL_TABS_OPEN", location, background: true, sourceTabId: activeTabId }, reopen_closed_tab);
}
export function openTabInBackground(location, reopen_closed_tab) {
  let activeTabId = arg2;
  if (arg2 === undefined) {
    activeTabId = ChannelTabsStore.getActiveTabId();
  }
  obj = { type: "CHANNEL_TABS_OPEN", location, background: true, sourceTabId: activeTabId };
  dispatchOpenTab(obj, reopen_closed_tab);
}
export function openChannelTabActive(id, guildId, reopen_closed_tab, arg3) {
  obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let sourceTabId = obj.sourceTabId;
  if (sourceTabId === undefined) {
    sourceTabId = ChannelTabsStore.getActiveTabId();
  }
  let prop = obj.newTabPickerSelection;
  if (prop === undefined) {
    prop = null;
  }
  const obj2 = { type: "CHANNEL_TABS_OPEN", location: { kind: "channel", channelId: id, guildId }, sourceTabId };
  const tmp3 = null != dispatchOpenTab(obj2, reopen_closed_tab, prop) && SelectedChannelStore.getCurrentlySelectedChannelId() !== id;
  if (tmp3) {
    navigateTabToChannel(id, guildId);
  }
}
export function openTabWithoutHistory(tabLocationForPath, reopen_closed_tab, prop) {
  let tmp = prop;
  if (prop === undefined) {
    tmp = null;
  }
  obj = { type: "CHANNEL_TABS_OPEN", location: tabLocationForPath, sourceTabId: null };
  return null != dispatchOpenTab(obj, reopen_closed_tab, tmp);
}
export function reopenClosedChannelTab() {
  let obj4;
  const first = ChannelTabsStore.getRecentlyClosed()[0];
  let tmp2 = null != first;
  if (tmp2) {
    obj = { type: "CHANNEL_TABS_OPEN", location: null, index: null, pinned: null, sourceTabId: null };
    ({ location: obj.location, index: obj.index, pinned: obj.pinned } = first);
    tmp2 = null != dispatchOpenTab(obj, "reopen_closed_tab");
  }
  if (tmp2) {
    const _location = first.location;
    const obj2 = {};
    if ("route" === _location.kind) {
      const isTabSwitch = obj2.isTabSwitch;
      const transitionExtras = obj2.transitionExtras;
      let tmp10 = transitionExtras;
      const tmp6 = undefined !== isTabSwitch && isTabSwitch;
      const transitionTo = router_utils.transitionTo;
      const routePath = _location.routePath;
      router_utils;
      if (tmp6) {
        const obj3 = { state: obj4 };
        const merged = Object.assign(transitionExtras);
        let state;
        if (transitionExtras != null) {
          state = transitionExtras.state;
        }
        obj4 = { restoreSavedScroll: true };
        const merged1 = Object.assign(state);
        tmp10 = obj3;
      }
      transitionTo(routePath, tmp10);
    } else {
      navigateTabToChannel(_location.channelId, _location.guildId, obj2);
    }
  }
}
export function openFriendsTabActive(reopen_closed_tab) {
  let obj2;
  obj = { type: "CHANNEL_TABS_OPEN", location: obj2.getFriendsTabLocation() };
  obj2 = ChannelTabRoutes;
  let tmp3 = null != dispatchOpenTab(obj, reopen_closed_tab);
  if (tmp3) {
    const tmpResult = router_utils;
    tmp3 = tmpResult.getHistory().location.pathname !== authStore2.FRIENDS;
  }
  if (tmp3) {
    const tmpResult2 = router_utils;
    tmpResult2.transitionTo(authStore2.FRIENDS);
  }
}
export function navigateToRoute(routePath, routeLabel, replace) {
  const activeTabId = ChannelTabsStore.getActiveTabId();
  const tabs = ChannelTabsStore.getTabs();
  obj = { type: "CHANNEL_TABS_NAVIGATE_ROUTE", routePath, routeLabel, replace };
  const obj2 = DispatcherDefault;
  obj2.dispatch(obj);
  const activeTab = ChannelTabsStore.getActiveTab();
  const tmp4 = null == activeTabId || null == activeTab || tabs.some((id) => id.id === activeTab.id);
  if (!tmp4) {
    trackChannelTabOpened(activeTab, { method: "page_navigation", isNewTab: true, focused: true });
  }
}
export { TabHistoryNavResult };
export function navigateActiveTabHistory(arg0) {
  let closure_0;
  let hash;
  let pathname;
  let search;
  const tmp = _require;
  obj = require("TabsExperiment");
  if (obj.getTabsExperimentEnabled("navigateActiveTabHistory")) {
    let tmp4 = ChannelTabsStore;
    const activeTab = ChannelTabsStore.getActiveTab();
    if (null == activeTab) {
      return obj.Passthrough;
    } else {
      const sum = activeTab.index + arg0;
      if (sum >= 0) {
        if (sum < activeTab.entries.length) {
          let fn;
          _require = tmp28;
          if ("route" === activeTab.entries[sum].kind) {
            fn = function c() {
              let obj3;
              obj = closure_13;
              if (closure_13 === undefined) {
                obj = {};
              }
              if ("route" === closure_0.kind) {
                const isTabSwitch = obj.isTabSwitch;
                const transitionExtras = obj.transitionExtras;
                let tmp8 = transitionExtras;
                const tmp4 = undefined !== isTabSwitch && isTabSwitch;
                const transitionTo = router_utils.transitionTo;
                const routePath = tmp.routePath;
                router_utils;
                if (tmp4) {
                  const obj2 = { state: obj3 };
                  const merged = Object.assign(transitionExtras);
                  let state;
                  if (transitionExtras != null) {
                    state = transitionExtras.state;
                  }
                  obj3 = { restoreSavedScroll: true };
                  const merged1 = Object.assign(state);
                  tmp8 = obj2;
                }
                transitionTo(routePath, tmp8);
              } else {
                navigateTabToChannel(closure_0.channelId, closure_0.guildId, obj);
              }
            };
          } else if (null != ChannelStore.getChannel(activeTab.entries[sum].channelId)) {
            fn = function c() {
              navigateTabToChannel(closure_0.channelId, closure_0.guildId, closure_13);
            };
          } else if (null == activeTab.entries[sum].guildId) {
            let tmp8 = obj;
            return obj.Noop;
          } else {
            ({ guildId: importDefault, channelId: dependencyMap } = activeTab.entries[sum]);
            fn = function c() {
              obj = router_utils;
              return obj.transitionTo(authStore2.CHANNEL(importDefault, dependencyMap));
            };
          }
          const _window = window;
          let flag = false;
          if ("navigation" in window) {
            const _window2 = window;
            navigation = window.navigation;
            const currentEntry = navigation.currentEntry;
            let index;
            if (currentEntry != null) {
              index = currentEntry.index;
            }
            let tmp11 = null;
            if (null != index) {
              const tmp12 = navigation.entries()[index + arg0];
              let url;
              if (tmp12 != null) {
                url = tmp12.url;
              }
              tmp11 = url;
            }
            flag = false;
            if (null != tmp11) {
              const _URL = URL;
              const self = this;
              const self2 = this;
              const uRL = new URL(tmp11);
              ({ pathname, search, hash } = uRL);
              const _HermesInternal = HermesInternal;
              const tmpResult = tmp(14126);
              const tabLocationForPath = tmpResult.getTabLocationForPath("" + pathname + search + hash);
              let isSameTabLocationResult = null != tabLocationForPath;
              if (isSameTabLocationResult) {
                const tmpResult2 = tmp(14126);
                isSameTabLocationResult = tmpResult2.isSameTabLocation(tabLocationForPath, tmp28);
              }
              flag = isSameTabLocationResult;
            }
          }
          if (flag) {
            let forward;
            if (-1 === arg0) {
              forward = tmp(1100).back;
            } else {
              forward = tmp(1100).forward;
            }
            fn = forward;
          }
          let str3 = "CHANNEL_TABS_FORWARD";
          const dispatch = DispatcherDefault.dispatch;
          DispatcherDefault;
          if (-1 === arg0) {
            str3 = "CHANNEL_TABS_BACK";
          }
          let obj2 = { type: str3 };
          dispatch(obj2);
          fn();
          return obj.Navigated;
        }
      }
      return obj.Noop;
    }
  } else {
    return obj.Passthrough;
  }
}
export { selectChannelTab };
export function switchToOpenChannelTab(dMFromUserId, quick_switcher, transitionExtras) {
  let closure_0 = dMFromUserId;
  obj = TabsExperiment;
  if (obj.getTabsExperimentEnabled("switchToOpenChannelTab")) {
    const activeTab = ChannelTabsStore.getActiveTab();
    let kind;
    const obj2 = ChannelTabsStore;
    if (activeTab != null) {
      kind = activeTab.kind;
    }
    if ("channel" === kind) {
      if (activeTab.channelId === dMFromUserId) {
        return false;
      }
    }
    const tabs = obj2.getTabs();
    const found = tabs.find((kind) => "channel" === kind.kind && kind.channelId === closure_0);
    let flag2 = null != found;
    if (flag2) {
      const obj3 = { openVoiceChat: false, transitionExtras };
      selectChannelTab(found.id, quick_switcher, obj3);
      flag2 = true;
    }
    return flag2;
  } else {
    return false;
  }
}
export function cycleChannelTab(arg0) {
  let activeTabId;
  const tabs = ChannelTabsStore.getTabs();
  if (tabs.length > 1) {
    const findIndexResult = tabs.findIndex((id) => id.id === activeTabId.getActiveTabId());
    if (-1 !== findIndexResult) {
      selectChannelTab(tabs[(findIndexResult + arg0 + tabs.length) % tabs.length].id, "keyboard_cycle");
    }
  }
}
export function moveChannelTab(tabId, toIndex) {
  let channelId;
  let channelTabPageName;
  let guildId;
  let closure_0 = tabId;
  const tabs = ChannelTabsStore.getTabs();
  const findIndexResult = tabs.findIndex((id) => id.id === closure_0);
  const obj2 = { type: "CHANNEL_TABS_MOVE", tabId, toIndex };
  const obj3 = DispatcherDefault;
  obj3.dispatch(obj2);
  const tabs1 = ChannelTabsStore.getTabs();
  const findIndexResult1 = tabs1.findIndex((id) => id.id === closure_0);
  obj = ChannelTabsStore;
  const tmp6 = -1 !== findIndexResult && -1 !== findIndexResult1 && findIndexResult1 !== findIndexResult;
  if (tmp6) {
    const trackWithMetadata = tmp2(5687).trackWithMetadata;
    const CHANNEL_TAB_REORDERED = unpackModuleId.CHANNEL_TAB_REORDERED;
    AppAnalyticsUtilsDefault;
    const tabs2 = obj.getTabs();
    const obj4 = { tab_kind: tabs1[findIndexResult1].kind, tab_route: channelTabPageName, channel_id: channelId, guild_id: guildId, tab_count: tabs2.length, pinned_tab_count: tabs2.filter(f108506).length };
    channelTabPageName = null;
    if ("route" === tabs1[findIndexResult1].kind) {
      const obj7 = ChannelTabRoutes;
      channelTabPageName = obj7.getChannelTabPageName(tmp9.routePath);
    }
    channelId = null;
    if ("channel" === tabs1[findIndexResult1].kind) {
      channelId = tmp9.channelId;
    }
    guildId = null;
    if ("channel" === tabs1[findIndexResult1].kind) {
      guildId = null;
      const obj8 = FavoritesUtils;
      if (!obj8.isFavoritesGuildId(tabs1[findIndexResult1].guildId)) {
        guildId = tmp9.guildId;
      }
    }
    const obj5 = { from_index: findIndexResult, to_index: findIndexResult1, is_pinned: tabs1[findIndexResult1].pinned };
    const merged = Object.assign(obj4);
    trackWithMetadata(CHANNEL_TAB_REORDERED, obj5);
  }
}
export function saveTabScrollPosition(key, scrollTop) {
  obj = DispatcherDefault;
  const obj2 = { type: "CHANNEL_TABS_SAVE_SCROLL_POSITION", key, scrollTop };
  obj.dispatch(obj2);
}
export function setChannelTabPinned(tabId, pinned, source) {
  let closure_0 = tabId;
  const tabs = ChannelTabsStore.getTabs();
  const found = tabs.find((id) => id.id === closure_0);
  pinned = undefined;
  obj = ChannelTabsStore;
  if (found != null) {
    pinned = found.pinned;
  }
  const obj2 = DispatcherDefault;
  const obj3 = { type: "CHANNEL_TABS_SET_PINNED", tabId, pinned };
  obj2.dispatch(obj3);
  const tabs1 = obj.getTabs();
  const found1 = tabs1.find((id) => id.id === closure_0);
  const tmp5 = null != found1 && pinned !== found1.pinned;
  if (tmp5) {
    trackChannelTabPinToggled(found1, source);
  }
}
export { trackChannelTabPinToggled };
export function closeChannelTab(tabId, source) {
  let channelId;
  let channelTabPageName;
  let guildId;
  let obj10;
  let closure_0 = tabId;
  const tabs = ChannelTabsStore.getTabs();
  const found = tabs.find((id) => id.id === closure_0);
  if (null != found) {
    const tmp31 = ChannelTabsStore.getActiveTabId() === tabId;
    const obj2 = { type: "CHANNEL_TABS_CLOSE", tabId };
    const obj9 = DispatcherDefault;
    obj9.dispatch(obj2);
    const tabs1 = obj.getTabs();
    const someResult = tabs1.some((id) => id.id === closure_0);
    const tmp36 = !someResult;
    if (tmp36) {
      const trackWithMetadata = tmp32(5687).trackWithMetadata;
      const CHANNEL_TAB_CLOSED = unpackModuleId.CHANNEL_TAB_CLOSED;
      AppAnalyticsUtilsDefault;
      const tabs2 = obj.getTabs();
      const obj5 = { tab_kind: found.kind, tab_route: channelTabPageName, channel_id: channelId, guild_id: guildId, tab_count: tabs2.length, pinned_tab_count: tabs2.filter(f108506).length };
      channelTabPageName = null;
      if ("route" === found.kind) {
        const obj3 = ChannelTabRoutes;
        channelTabPageName = obj3.getChannelTabPageName(found.routePath);
      }
      channelId = null;
      if ("channel" === found.kind) {
        channelId = found.channelId;
      }
      guildId = null;
      if ("channel" === found.kind) {
        guildId = null;
        const obj4 = FavoritesUtils;
        if (!obj4.isFavoritesGuildId(found.guildId)) {
          guildId = found.guildId;
        }
      }
      const obj6 = { source, was_active: tmp31, was_pinned: found.pinned, closed_count: 1 };
      const merged = Object.assign(obj5);
      trackWithMetadata(CHANNEL_TAB_CLOSED, obj6);
    }
    if (tmp31) {
      const activeTab = obj.getActiveTab();
      if (null != activeTab) {
        if (!someResult) {
          trackChannelTabOpened(activeTab, { method: "close", isNewTab: false, focused: true });
        }
        let obj7 = closure_13;
        if (closure_13 === undefined) {
          obj7 = {};
        }
        if ("route" === activeTab.kind) {
          const isTabSwitch = obj7.isTabSwitch;
          const transitionExtras = obj7.transitionExtras;
          let tmp22 = transitionExtras;
          const tmp19 = undefined !== isTabSwitch && isTabSwitch;
          const transitionTo = router_utils.transitionTo;
          const routePath = activeTab.routePath;
          router_utils;
          if (tmp19) {
            const obj8 = { state: obj10 };
            const merged1 = Object.assign(transitionExtras);
            let state;
            if (transitionExtras != null) {
              state = transitionExtras.state;
            }
            obj10 = { restoreSavedScroll: true };
            const merged2 = Object.assign(state);
            tmp22 = obj8;
          }
          transitionTo(routePath, tmp22);
        } else {
          navigateTabToChannel(activeTab.channelId, activeTab.guildId, obj7);
        }
      }
    }
  }
}
export function closeOtherChannelTabs(tabId, mode) {
  let str;
  const otherTabsToClose = ChannelTabsStore.getOtherTabsToClose(tabId, mode);
  obj = ChannelTabsStore;
  if (0 !== otherTabsToClose.length) {
    const activeTabId = obj.getActiveTabId();
    const obj2 = { type: "CHANNEL_TABS_CLOSE_OTHERS", tabId, mode };
    const obj3 = DispatcherDefault;
    obj3.dispatch(obj2);
    const iter = otherTabsToClose[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp4 = nextResult;
      let tmp7 = AppAnalyticsUtilsDefault;
      let obj4 = { source: str, was_active: tmp4.id === activeTabId, was_pinned: tmp4.pinned, closed_count: otherTabsToClose.length };
      let trackWithMetadata = tmp7.trackWithMetadata;
      let CHANNEL_TAB_CLOSED = unpackModuleId.CHANNEL_TAB_CLOSED;
      let merged = Object.assign(getTabProperties(nextResult));
      str = "close_right";
      if ("all" === mode) {
        str = "close_others";
      }
      let trackWithMetadataResult = trackWithMetadata(CHANNEL_TAB_CLOSED, obj4);
      continue;
    }
    const activeTab = ChannelTabsStore.getActiveTab();
    const tmp17 = null != activeTab && activeTab.id !== activeTabId;
    if (tmp17) {
      trackChannelTabOpened(activeTab, { method: "close", isNewTab: false, focused: true });
      navigateToTabLocation(activeTab, closure_13);
    }
  }
}
