// Module ID: 13728
// Function ID: 13729
// Name: ChannelTabsStore
// Dependencies: [109, 32, 1248, 502, 5223, 5089, 5219, 1389, 1071, 5042, 5410, 13729, 13730, 504, 572, 2]

// Module 13728 (ChannelTabsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5042 */;
import FrecencyDefault from "Frecency" /* 5410 */;
import TabsExperiment from "TabsExperiment" /* 13730 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import DefaultRouteStore from "DefaultRouteStore" /* 5223 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5089 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _null, _require;

const f105905 = (arg0) => {
  const tmp = handleChannelSelect(arg0);
  const found = items.find((id) => id.id === closure_1_14);
  let hasItem = null != found && set.has(found.id);
  if (hasItem) {
    let flag;
    if ("route" === found.kind) {
      if (found.routePath === Routes.FRIENDS) {
        set.add(found.id);
        flag = false;
      }
      hasItem = flag;
    }
    set.delete(found.id);
    flag = "channel" === found.kind && !isStaticChannelRoute(found.channelId);
    if (flag) {
      const channelId = found.channelId;
      closure_26.track(channelId);
      pruneOpenedChannels();
      closure_22 = closure_22.filter((channelId) => channelId.channelId !== channelId);
      flag = true;
    }
  }
  return false !== tmp || hasItem;
};
const f105907 = (id) => {
  let diff;
  if (id.id !== closure_2_14) {
    return id;
  } else {
    entries = id.entries;
    items = [];
    items[HermesBuiltin.arraySpread(items, entries.slice(0, id.index + 1), 0)] = obj;
    const substr = items.slice(-50);
    obj = { id: id.id, pinned: true === id.pinned, entries: substr, index: diff };
    diff = substr.length - 1;
    const merged = Object.assign(obj);
    return obj;
  }
};
const f105914 = (pinned) => pinned.pinned;
const f105915 = (pinned) => !pinned.pinned;
const f105917 = (id) => id.id === closure_1_14;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (StringResult) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const callResult = obj[Symbol.toPrimitive].call(obj, "string");
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function pruneOpenedChannels() {
  set = new Set(closure_26.frequently);
  const keys = Object.keys(closure_26.usageHistory);
  for (const item10017 of keys) {
    if (!set.has(item10017)) {
      delete closure_26.usageHistory[item10017];
    }
    continue;
  }
}
function recordClosedTab(id) {
  set.delete(id.id);
  if ("channel" === id.kind) {
    const channelId = id.channelId;
    const _Date = Date;
    items = [{ channelId, guildId: id.guildId, closedAt: Date.now() }];
    const obj = { channelId, guildId: id.guildId, closedAt: Date.now() };
    HermesBuiltin.arraySpread(items, closure_22.filter((channelId) => channelId.channelId !== channelId), 1);
    closure_22 = items.slice(0, 10);
  }
}
function createTab(routeTabForLocation, arg1) {
  let closure_0;
  let mapped;
  let substr1;
  let tmp2 = arg1;
  if (arg1 === undefined) {
    tmp2 = activeTabId;
  }
  _require = tmp2;
  let tmp3;
  if (null != tmp2) {
    let found = items.find((id) => id.id === closure_0);
    if (found == null) {
      found = items.find((id) => id.id === activeTabId);
    }
    tmp3 = found;
  }
  if (null != tmp3) {
    const entries = tmp3.entries;
    const _Math = Math;
    const substr = entries.slice(Math.max(0, tmp3.index - 10), tmp3.index + 1);
    mapped = substr.map((item) => {
      const obj = {};
      const merged = Object.assign(item);
      return obj;
    });
  } else {
    mapped = [];
  }
  const atResult = mapped.at(-1);
  if (null == atResult) {
    items = [];
    items[HermesBuiltin.arraySpread(items, mapped, 0)] = routeTabForLocation;
    substr1 = items.slice(-11);
  } else {
    let obj = require("ChannelTabRoutes");
    substr1 = mapped;
  }
  const obj2 = { id: String(+closure_16), pinned: false, entries: substr1, index: substr1.length - 1 };
  closure_16 = tmp13 + 1;
  let merged = Object.assign(routeTabForLocation);
  return obj2;
}
function navigateTo(routeTabForLocation2) {
  let closure_13;
  let id;
  let obj2;
  const tmp2 = tabsExperimentEnabled;
  if (tmp2) {
    let closure_17 = null;
    c18 = null;
    if (null == routeTabForLocation2) {
      return false;
    } else if (0 === items.length) {
      const tmp34 = createTab(routeTabForLocation2);
      items = [tmp34];
      id = tmp34.id;
    } else {
      const found = items.find((id) => id.id === id);
      let tmp7 = null != found;
      if (tmp7) {
        let obj = require("ChannelTabRoutes");
        tmp7 = !obj.isSameTabLocation(found, routeTabForLocation2);
      }
      if (tmp7) {
        let tmp15;
        let hasItem = null != id;
        if (hasItem) {
          let tabId;
          if (obj2 != null) {
            tabId = obj2.tabId;
          }
          hasItem = tabId === id;
        }
        if (hasItem) {
          hasItem = set.has(id);
        }
        if (!hasItem) {
          obj2 = null;
        }
        if (found.pinned) {
          _require = routeTabForLocation2;
          const found1 = items.find((item) => {
            const obj = routeTabForLocation2(dependencyMap[11]);
            return obj.isSameTabLocation(item, routeTabForLocation2);
          });
          if (null != found1) {
            ({ id: c18, id } = found1);
          } else {
            const length = items.length;
            const currentUser = UserStore.getCurrentUser();
            let isStaffResult;
            if (currentUser != null) {
              isStaffResult = currentUser.isStaff();
            }
            let num = 9;
            if (true === isStaffResult) {
              num = 25;
            }
            if (length >= num) {
              if (null != id) {
                closure_17 = id;
                const mapped = items.map((id) => {
                  let tmp = id;
                  if (id.id === id) {
                    const obj = { pinned: false };
                    const merged = Object.assign(id);
                    tmp = obj;
                  }
                  return tmp;
                });
                const items1 = [];
                const arraySpreadResult = HermesBuiltin.arraySpread(items1, mapped.filter(f105914), 0);
                HermesBuiltin.arraySpread(items1, mapped.filter(f105915), arraySpreadResult);
                _require = routeTabForLocation2;
                items = items1.map(f105907);
              }
            }
            const tmp21 = createTab(routeTabForLocation2);
            const items2 = [];
            items2[HermesBuiltin.arraySpread(items2, items, 0)] = tmp21;
            items = items2;
            if (null != id) {
              obj2 = { tabId: tmp21.id, openerId: id, survivesSwitchToOpener: true };
            }
            id = tmp21.id;
          }
          tmp15 = tmp26;
        } else {
          _require = routeTabForLocation2;
          items = items.map(f105907);
        }
        tmp7 = tmp15;
      }
      return tmp7;
    }
  } else {
    return false;
  }
}
function initializeTabs() {
  let closure_13;
  let guildId;
  let guildId1;
  let guildId2;
  let routeTabForLocation2;
  const tmp2 = c20;
  if (tmp2) {
    let tmp47;
    if (0 === items.length) {
      const _window3 = window;
      const obj9 = routeTabForLocation2(13729);
      let routeTabForLocation = obj9.getRouteTabForLocation(window.location);
      if (null == routeTabForLocation) {
        const currentlySelectedChannelId = SelectedChannelStore.getCurrentlySelectedChannelId();
        let tmp55 = null;
        if (null != currentlySelectedChannelId) {
          tmp55 = null;
          if (!isStaticChannelRoute(currentlySelectedChannelId)) {
            const obj2 = { kind: "channel", channelId: currentlySelectedChannelId, guildId };
            guildId = SelectedGuildStore.getGuildId();
            if (guildId == null) {
              guildId = null;
            }
            tmp55 = obj2;
          }
        }
        routeTabForLocation = tmp55;
      }
      let flag4 = null != routeTabForLocation;
      if (flag4) {
        const tmp60 = createTab(routeTabForLocation);
        items = [tmp60];
        let id = tmp60.id;
        flag4 = true;
      }
      tmp47 = flag4;
    } else {
      tmp47 = trimToMaxTabs();
    }
    return tmp47;
  } else {
    let flag2;
    c20 = true;
    const _performance = performance;
    const tmp4 = trimToMaxTabs();
    const first = performance.getEntriesByType("navigation")[0];
    let type;
    if (first != null) {
      type = first.type;
    }
    if ("reload" === type) {
      if (items.some((id) => id.id === id)) {
        const _window2 = window;
        const obj7 = routeTabForLocation2(13729);
        let routeTabForLocation1 = obj7.getRouteTabForLocation(window.location);
        const tmp35 = navigateTo;
        if (null == routeTabForLocation1) {
          const currentlySelectedChannelId1 = SelectedChannelStore.getCurrentlySelectedChannelId();
          let tmp41 = null;
          if (null != currentlySelectedChannelId1) {
            tmp41 = null;
            if (!isStaticChannelRoute(currentlySelectedChannelId1)) {
              const obj3 = { kind: "channel", channelId: currentlySelectedChannelId1, guildId: guildId1 };
              guildId1 = SelectedGuildStore.getGuildId();
              if (guildId1 == null) {
                guildId1 = null;
              }
              tmp41 = obj3;
            }
          }
          routeTabForLocation1 = tmp41;
        }
        flag2 = false !== tmp35(routeTabForLocation1);
      }
      if (!flag2) {
        flag2 = tmp4;
      }
      return flag2;
    }
    let obj = routeTabForLocation2(13729);
    const _window = window;
    routeTabForLocation2 = obj.getRouteTabForLocation(window.location);
    if (null == routeTabForLocation2) {
      const currentlySelectedChannelId2 = SelectedChannelStore.getCurrentlySelectedChannelId();
      let tmp15 = null;
      if (null != currentlySelectedChannelId2) {
        tmp15 = null;
        if (!isStaticChannelRoute(currentlySelectedChannelId2)) {
          const obj4 = { kind: "channel", channelId: currentlySelectedChannelId2, guildId: guildId2 };
          guildId2 = SelectedGuildStore.getGuildId();
          if (guildId2 == null) {
            guildId2 = null;
          }
          tmp15 = obj4;
        }
      }
      routeTabForLocation2 = tmp15;
    }
    if (routeTabForLocation2 == null) {
      const obj5 = { pathname: DefaultRouteStore.defaultRoute };
      const tmp10Result = routeTabForLocation2(13729);
      routeTabForLocation2 = tmp10Result.getRouteTabForLocation(obj5);
    }
    flag2 = false;
    if (null != routeTabForLocation2) {
      const atResult = items.at(-1);
      if (null == atResult) {
        const tmp32 = createTab(routeTabForLocation2, null);
        const items1 = [];
        items1[HermesBuiltin.arraySpread(items1, items, 0)] = tmp32;
        items = items1;
        id = tmp32.id;
        flag2 = true;
      } else {
        if (atResult.pinned) {
          const currentUser = UserStore.getCurrentUser();
          let isStaffResult;
          if (currentUser != null) {
            isStaffResult = currentUser.isStaff();
          }
        }
        id = atResult.id;
        if (atResult.pinned) {
          id = atResult.id;
          const mapped = items.map((id) => {
            let tmp = id;
            if (id.id === id) {
              const obj = { pinned: false };
              const merged = Object.assign(id);
              tmp = obj;
            }
            return tmp;
          });
          const items2 = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items2, mapped.filter(f105914), 0);
          HermesBuiltin.arraySpread(items2, mapped.filter(f105915), arraySpreadResult);
          items = items2;
        }
        flag2 = true;
        const tmp10Result2 = routeTabForLocation2(13729);
        if (!tmp10Result2.isSameTabLocation(atResult, routeTabForLocation2)) {
          items = items.map(f105907);
          flag2 = true;
        }
      }
    }
  }
}
function trimToMaxTabs() {
  let c15;
  let closure_13;
  const length = items.length;
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  let num = 9;
  if (true === isStaffResult) {
    num = 25;
  }
  const diff = length - num;
  if (diff <= 0) {
    return false;
  } else {
    const _Set = Set;
    const found = items.filter((id) => id.id !== activeTabId);
    const substr = found.slice(-diff);
    const self = this;
    const self2 = this;
    set = new Set(substr.map((id) => id.id));
    items = items.filter((id) => !set.has(id.id));
    let tmp6 = null != _null;
    if (tmp6) {
      const hasItem = set.has(_null.tabId) || set.has(_null.openerId);
      tmp6 = hasItem;
    }
    if (tmp6) {
      _null = null;
    }
    return true;
  }
}
function handleChannelDelete(channel) {
  let c15;
  let closure_13;
  channel = channel.channel;
  let isStrandedBackgroundTab;
  const tmp = tabsExperimentEnabled;
  if (tmp) {
    isStrandedBackgroundTab = function isStrandedBackgroundTab(kind) {
      return "channel" === kind.kind && kind.channelId === channel.id && kind.id !== activeTabId;
    };
    if (items.some(isStrandedBackgroundTab)) {
      const _Set = Set;
      const found = items.filter(isStrandedBackgroundTab);
      const self = this;
      const self2 = this;
      set = new Set(found.map((id) => id.id));
      let tmp7 = null != _null;
      if (tmp7) {
        const hasItem = set.has(_null.tabId) || set.has(_null.openerId);
        tmp7 = hasItem;
      }
      if (tmp7) {
        _null = null;
      }
      items = items.filter((kind) => {
        if (typeof isStrandedBackgroundTab === "function") {
          return !("channel" === kind.kind && kind.channelId === channel.id && kind.id !== activeTabId);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      });
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function getLoadedSavedTabs() {
  const obj = {};
  const entries = Object.entries(closure_26.usageHistory);
  const tmp2 = entries[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let obj3 = { totalUses: null, recentUses: null };
    ({ totalUses: obj2.totalUses, recentUses: obj2.recentUses } = tmp5[1]);
    obj[tmp5[0]] = obj3;
    continue;
  }
  return { tabs: items, activeTabId, openedChannels: obj };
}
function loadTabsForUser(id) {
  function readSavedUsages(openedChannels) {
    let tmp6;
    let tmp7;
    const obj = {};
    if (null != openedChannels) {
      if (typeof openedChannels === "object") {
        const _Object = Object;
        const entries = Object.entries(openedChannels);
        let tmp = entries;
        const tmp20 = entries[Symbol.iterator]();
        while (tmp20 !== undefined) {
          let found;
          let tmp5 = _slicedToArray(tmp2, 2);
          [tmp6, tmp7] = tmp5;
          let tmp8 = tmp7;
          let recentUses;
          let _Array = Array;
          if (tmp7 != null) {
            recentUses = tmp7.recentUses;
          }
          if (isArray(recentUses)) {
            let recentUses1 = tmp8.recentUses;
            found = recentUses1.filter((item) => {
              let tmp = typeof item === "number";
              if (typeof item === "number") {
                tmp = item > 0;
              }
              return tmp;
            });
          } else {
            found = [];
          }
          let arr3 = found;
          let totalUses;
          if (tmp8 != null) {
            totalUses = tmp8.totalUses;
          }
          let tmp13 = typeof totalUses === "number";
          if (typeof totalUses === "number") {
            tmp13 = 0 !== arr3.length;
          }
          if (tmp13) {
            let obj2 = { totalUses: tmp8.totalUses, recentUses: arr3, frecency: -1, score: 0 };
            obj[tmp6] = obj2;
          }
          continue;
        }
        return obj;
      }
    }
    return obj;
  }
  if (null != c34) {
    let obj = {};
    let tmp = closure_33;
    let tmp2 = obj;
    let merged = Object.assign(closure_33);
    let tmp4 = c34;
    let tmp5 = getLoadedSavedTabs;
    obj[c34] = getLoadedSavedTabs();
    closure_33 = obj;
  }
  c34 = id;
  let tmp6 = null;
  if (null != id) {
    const tmp7 = closure_33;
    tmp6 = closure_33[id];
  }
  let tabs;
  if (tmp6 != null) {
    tabs = tmp6.tabs;
  }
  if (tabs == null) {
    tabs = [];
  }
  const mapped = tabs.map((id) => {
    let entries;
    let entries1;
    let index;
    let obj;
    if ("route" === id.kind) {
      const obj3 = { kind: "route", routePath: null, routeLabel: null };
      ({ routePath: obj2.routePath, routeLabel: obj2.routeLabel } = id);
      obj = obj3;
    } else {
      obj = { kind: "channel", channelId: null, guildId: null };
      ({ channelId: obj.channelId, guildId: obj.guildId } = id);
    }
    const obj4 = { id: id.id, pinned: true === id.pinned, entries, index };
    ({ entries, index } = id);
    const merged = Object.assign(obj);
    let tmp2 = obj4;
    if (Array.isArray(obj4.entries)) {
      tmp2 = obj4;
      if (obj4.entries.length > 50) {
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.min(Math.max(obj4.index, 0), obj4.entries.length - 1);
        const _Math3 = Math;
        const bound1 = Math.min(bound, obj4.entries.length - 50);
        const obj7 = { entries: entries1.slice(bound1, bound1 + 50), index: bound - bound1 };
        const merged1 = Object.assign(obj4);
        entries1 = obj4.entries;
        tmp2 = obj7;
      }
    }
    return tmp2;
  });
  items = [...mapped.filter(f105914), ...mapped.filter(f105915)];
  activeTabId = undefined;
  if (tmp6 != null) {
    activeTabId = tmp6.activeTabId;
  }
  if (activeTabId == null) {
    activeTabId = null;
  }
  closure_16 = items.reduce((acc, id) => {
    const NumberResult = Number(id.id);
    let tmp2 = acc;
    if (Number.isFinite(NumberResult)) {
      tmp2 = acc;
      if (NumberResult > acc) {
        tmp2 = NumberResult;
      }
    }
    return tmp2;
  }, 0) + 1;
  let someResult = null == activeTabId;
  if (!someResult) {
    let tmp10 = items;
    someResult = items.some((id) => id.id === activeTabId);
  }
  if (!someResult) {
    let tmp11 = items;
    const first = items[0];
    id = undefined;
    if (first != null) {
      id = first.id;
    }
    if (id == null) {
      id = null;
    }
    activeTabId = id;
  }
  let c15 = null;
  new Set();
  closure_22 = [];
  let openedChannels;
  let tmp15 = closure_26;
  const overwriteHistory = closure_26.overwriteHistory;
  if (tmp6 != null) {
    openedChannels = tmp6.openedChannels;
  }
  overwriteHistory(readSavedUsages(openedChannels));
  pruneOpenedChannels();
  c20 = false;
}
const Routes = Constants.Routes;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
let items = [];
let activeTabId = null;
let c15 = null;
let closure_16 = 1;
let c17 = null;
let c18 = null;
let c19 = false;
let c20 = false;
let tabsExperimentEnabled = false;
let closure_22 = [];
let set = new Set();
let frequently = null;
let closure_25 = [];
let obj = {
  computeBonus() {
    return 100;
  },
  lookupKey(arg0) {
    return arg0;
  },
  afterCompute() {

  },
  numFrequentlyItems: 10
};
let tmp3 = new FrecencyDefault(obj);
let closure_26 = tmp3;
let closure_33 = {};
let c34 = null;
const PersistedStore = get_initializedDefault.PersistedStore;
class ChannelTabsStore extends PersistedStore {
  initialize(arg0) {
    let obj = arg0;
    this.waitFor(ApexExperimentStore, AuthenticationStore, DefaultRouteStore, SelectedChannelStore, SelectedGuildStore, UserStore);
    items = [ApexExperimentStore];
    this.syncWith(items, () => {
      const obj = require("TabsExperiment");
      tabsExperimentEnabled = obj.getTabsExperimentEnabled("ChannelTabsStore.syncWith");
      let flag = tabsExperimentEnabled !== tabsExperimentEnabled;
      if (flag) {
        if (tabsExperimentEnabled) {
          tabsExperimentEnabled = closure_1_19;
        }
        flag = true;
        if (tabsExperimentEnabled) {
          initializeTabs();
          flag = true;
        }
      }
      return flag;
    });
    const obj2 = AuthenticationStore;
    if (arg0 == null) {
      obj = {};
    }
    closure_33 = obj;
    c34 = null;
    loadTabsForUser(obj2.getId());
    const obj3 = TabsExperiment;
    tabsExperimentEnabled = obj3.getTabsExperimentEnabled("ChannelTabsStore.initialize");
    if (tabsExperimentEnabled !== tabsExperimentEnabled) {
      if (tabsExperimentEnabled) {
        tabsExperimentEnabled = c19;
      }
      if (tabsExperimentEnabled) {
        initializeTabs();
      }
    }
  }
  getState() {
    let obj;
    if (null == c34) {
      obj = closure_33;
    } else {
      obj = {};
      const merged = Object.assign(closure_33);
      obj[c34] = getLoadedSavedTabs();
    }
    return obj;
  }
  getTabs() {
    return items;
  }
  getActiveTabId() {
    return activeTabId;
  }
  getActiveTab() {
    let found = items.find((id) => id.id === activeTabId);
    if (found == null) {
      found = null;
    }
    return found;
  }
  getTabUnpinnedAtLimit() {
    let found = items.find((id) => id.id === closure_1_17);
    if (found == null) {
      found = null;
    }
    return found;
  }
  getTabRefocusedFromPinned() {
    let found = items.find((id) => id.id === closure_1_18);
    if (found == null) {
      found = null;
    }
    return found;
  }
  getOtherTabsToClose(tabId, mode) {
    let closure_0 = tabId;
    let closure_1 = mode;
    const findIndexResult = items.findIndex((id) => id.id === tabId);
    if (-1 === findIndexResult) {
      items = [];
    } else {
      items = items.filter((pinned, index) => {
        let tmp = !pinned.pinned && index !== findIndexResult;
        if (tmp) {
          tmp = "all" === closure_1 || index > findIndexResult;
          const tmp4 = "all" === closure_1 || index > findIndexResult;
        }
        return tmp;
      });
    }
    return items;
  }
  getCloseOtherTabsCount(arg0) {
    let closure_0 = arg0;
    const all = "all";
    const findIndexResult = items.findIndex((id) => id.id === tabId);
    if (-1 === findIndexResult) {
      items = [];
    } else {
      items = items.filter((pinned, index) => {
        let tmp = !pinned.pinned && index !== findIndexResult;
        if (tmp) {
          tmp = "all" === closure_1 || index > findIndexResult;
          const tmp4 = "all" === closure_1 || index > findIndexResult;
        }
        return tmp;
      });
    }
    return items.length;
  }
  getCloseTabsToRightCount(arg0) {
    let closure_0 = arg0;
    const right = "right";
    const findIndexResult = items.findIndex((id) => id.id === tabId);
    if (-1 === findIndexResult) {
      items = [];
    } else {
      items = items.filter((pinned, index) => {
        let tmp = !pinned.pinned && index !== findIndexResult;
        if (tmp) {
          tmp = "all" === closure_1 || index > findIndexResult;
          const tmp4 = "all" === closure_1 || index > findIndexResult;
        }
        return tmp;
      });
    }
    return items.length;
  }
  getRecentlyClosed() {
    return closure_22;
  }
  getFrequentlyOpenedChannelIds() {
    frequently = usageHistory.frequently;
    if (frequently !== frequently) {
      closure_25 = frequently.filter((item) => {
        let num;
        if (usageHistory.usageHistory[item] != null) {
          num = tmp.totalUses;
        }
        if (num == null) {
          num = 0;
        }
        return num >= 2;
      });
    }
    return closure_25;
  }
  getMaxTabs() {
    const currentUser = UserStore.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    let num = 9;
    if (true === isStaffResult) {
      num = 25;
    }
    return num;
  }
  isAtMaxTabs() {
    const length = items.length;
    const currentUser = UserStore.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    let num = 9;
    if (true === isStaffResult) {
      num = 25;
    }
    return length >= num;
  }
  canGoBackInActiveTab() {
    const activeTab = this.getActiveTab();
    return null != activeTab && activeTab.index > 0;
  }
  canGoForwardInActiveTab() {
    const activeTab = this.getActiveTab();
    return null != activeTab && activeTab.index < activeTab.entries.length - 1;
  }
}
const prototype = ChannelTabsStore.prototype;
ChannelTabsStore.displayName = "ChannelTabsStore";
ChannelTabsStore.persistKey = "ChannelTabsStore";
items = [
  (enabled) => {
    let flag;
    const obj = { tabs: [], activeTabId: null, enabled: flag };
    flag = undefined;
    if (enabled != null) {
      flag = enabled.enabled;
    }
    if (flag == null) {
      flag = false;
    }
    return obj;
  },
  (arg0) => {
    const id = AuthenticationStore.getId();
    if (null != arg0) {
      let obj;
      if (null != id) {
        obj = {};
        obj[id] = arg0;
      }
      return obj;
    }
    obj = {};
  }
];
ChannelTabsStore.migrations = items;
let obj2 = {
  CHANNEL_TABS_OPEN: function handleOpenTab(location) {
    const tmp2 = tabsExperimentEnabled;
    if (tmp2) {
      const length = items.length;
      const currentUser = UserStore.getCurrentUser();
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      let num = 9;
      if (true === isStaffResult) {
        num = 25;
      }
      if (length < num) {
        let obj4;
        const _location = location.location;
        const tmp25 = createTab;
        if ("route" === _location.kind) {
          const obj = { kind: "route", routePath: null, routeLabel: null };
          ({ routePath: obj3.routePath, routeLabel: obj3.routeLabel } = _location);
          obj4 = obj;
        } else {
          obj4 = { kind: "channel", channelId: null, guildId: null };
          ({ channelId: obj2.channelId, guildId: obj2.guildId } = _location);
        }
        const tmp25Result = tmp25(obj4, undefined === location.sourceTabId ? activeTabId : location.sourceTabId);
        items = [];
        items[HermesBuiltin.arraySpread(items, items, 0)] = tmp25Result;
        if (null == activeTabId) {
          activeTabId = tmp25Result.id;
        } else if (true !== location.background) {
          let c15 = { tabId: tmp25Result.id, openerId: activeTabId, survivesSwitchToOpener: false };
          const obj7 = { tabId: tmp25Result.id, openerId: activeTabId, survivesSwitchToOpener: false };
          activeTabId = tmp25Result.id;
        }
        if ("route" === tmp25Result.kind) {
          if (tmp25Result.routePath === Routes.FRIENDS) {
            set.add(tmp25Result.id);
          }
        }
        set.delete(tmp25Result.id);
        const tmp15 = "channel" === tmp25Result.kind && !isStaticChannelRoute(tmp25Result.channelId);
        if (tmp15) {
          const channelId = tmp25Result.channelId;
          closure_26.track(channelId);
          pruneOpenedChannels();
          closure_22 = closure_22.filter((channelId) => channelId.channelId !== channelId);
        }
      }
    }
    return false;
  },
  CHANNEL_TABS_CLOSE: function handleCloseTab(tabId) {
    tabId = tabId.tabId;
    const tmp2 = tabsExperimentEnabled;
    if (tmp2) {
      const findIndexResult = items.findIndex((id) => id.id === tabId);
      if (-1 === findIndexResult) {
        return false;
      } else if (1 === items.length) {
        return false;
      } else {
        if (items[findIndexResult].id === activeTabId) {
          const id = items[findIndexResult].id;
          let tabId1;
          if (_null != null) {
            tabId1 = _null.tabId;
          }
          if (tabId1 === id) {
            let openerId = _null.openerId;
          } else {
            let openerId1;
            if (_null != null) {
              openerId1 = _null.openerId;
            }
            openerId = null;
            if (openerId1 === id) {
              openerId = _null.tabId;
            }
          }
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items, items.slice(findIndexResult + 1), 0);
          const substr = items.slice(0, findIndexResult);
          HermesBuiltin.arraySpread(items, substr.reverse(), arraySpreadResult);
          let found = items.find((id) => id.id === openerId);
          if (found == null) {
            found = items[0];
          }
          activeTabId = found.id;
        }
        items = items.filter((id) => id.id !== tabId);
        const _Set = Set;
        const items1 = [tabId];
        const self2 = this;
        const self = this;
        set = new Set(items1);
        let tmp22 = null != _null;
        if (tmp22) {
          const hasItem = set.has(_null.tabId) || set.has(_null.openerId);
          tmp22 = hasItem;
        }
        if (tmp22) {
          _null = null;
        }
        set.delete(items[findIndexResult].id);
        if ("channel" === items[findIndexResult].kind) {
          const channelId = tmp34.channelId;
          const _Date = Date;
          const items2 = [{ channelId, guildId: items[findIndexResult].guildId, closedAt: Date.now() }];
          const obj = { channelId, guildId: items[findIndexResult].guildId, closedAt: Date.now() };
          HermesBuiltin.arraySpread(items2, closure_22.filter((channelId) => channelId.channelId !== channelId), 1);
          closure_22 = items2.slice(0, 10);
        }
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_CLOSE_OTHERS: function handleCloseOtherTabs(tabId) {
    let tmp;
    tabId = tabId.tabId;
    set = undefined;
    const tmp2 = tabsExperimentEnabled;
    if (tmp2) {
      let closure_1 = tmp;
      const findIndexResult = items.findIndex((id) => id.id === tabId);
      if (-1 === findIndexResult) {
        items = [];
      } else {
        items = items.filter((pinned, index) => {
          let tmp = !pinned.pinned && index !== findIndexResult;
          if (tmp) {
            tmp = "all" === closure_1 || index > findIndexResult;
            const tmp4 = "all" === closure_1 || index > findIndexResult;
          }
          return tmp;
        });
      }
      if (0 === items.length) {
        return false;
      } else {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(items.map((id) => id.id));
        const hasItem = null != activeTabId && set.has(activeTabId);
        if (hasItem) {
          activeTabId = tabId;
        }
        items = items.filter((id) => !set.has(id.id));
        let tmp10 = null != _null;
        if (tmp10) {
          const hasItem1 = set.has(_null.tabId) || set.has(_null.openerId);
          tmp10 = hasItem1;
        }
        if (tmp10) {
          _null = null;
        }
        const reversed = items.reverse();
        const item = reversed.forEach(recordClosedTab);
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_SET_ACTIVE: function handleSetActiveTab(tabId) {
    tabId = tabId.tabId;
    const tmp = tabsExperimentEnabled;
    if (tmp) {
      if (activeTabId !== tabId) {
        if (null == items.find((id) => id.id === tabId)) {
          return false;
        } else {
          if (null != _null) {
            let tmp9;
            let tmp6 = activeTabId === _null.tabId;
            if (tmp6) {
              tmp9 = tabId === _null.openerId;
            } else {
              tmp9 = activeTabId === _null.openerId && tabId === _null.tabId;
            }
            let tmp12 = !tmp9;
            if (tmp9) {
              if (tmp6) {
                tmp6 = !_null.survivesSwitchToOpener;
              }
              tmp12 = tmp6;
            }
            if (tmp12) {
              _null = null;
            }
          }
          activeTabId = tabId;
        }
      }
    }
    return false;
  },
  CHANNEL_TABS_MOVE: function handleMoveTab(tabId) {
    tabId = tabId.tabId;
    const tmp3 = tabsExperimentEnabled;
    if (tmp3) {
      const findIndexResult = items.findIndex((id) => id.id === tabId);
      if (-1 === findIndexResult) {
        return false;
      } else {
        let items1;
        const length = items.filter((pinned) => pinned.pinned).length;
        if (items[findIndexResult].pinned) {
          items = [0, length - 1];
          items1 = items;
        } else {
          items1 = [length, items.length - 1];
        }
        const tmp8 = _slicedToArray(items1, 2);
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.max(tmp8[0], Math.min(tmp2, tmp8[1]));
        const tmp7 = _slicedToArray;
        if (findIndexResult === bound) {
          return false;
        } else {
          const items2 = [];
          HermesBuiltin.arraySpread(items2, items, 0);
          items2.splice(bound, 0, tmp7(items2.splice(findIndexResult, 1), 1)[0]);
          items = items2;
        }
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_SET_PINNED: function handleSetPinned(arg0) {
    let closure_129_0;
    let pinned;
    ({ tabId: closure_129_0, pinned } = arg0);
    const found = items.find((id) => id.id === closure_1_0);
    const tmp3 = tabsExperimentEnabled;
    if (tmp3) {
      if (null != found) {
        if (found.pinned !== pinned) {
          const found1 = items.filter((id) => id.id !== found.id);
          const length = found1.filter((pinned) => pinned.pinned).length;
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items, found1.slice(0, length), 0);
          const obj = { pinned };
          const merged = Object.assign(found);
          items[arraySpreadResult] = obj;
          HermesBuiltin.arraySpread(items, found1.slice(length), arraySpreadResult + 1);
        }
      }
    }
    return false;
  },
  CHANNEL_TABS_BACK: f105905,
  CHANNEL_TABS_FORWARD: f105905,
  CHANNEL_TABS_NAVIGATE_ROUTE: f105905,
  CHANNEL_SELECT: f105905,
  CHANNEL_DELETE: handleChannelDelete,
  CONNECTION_OPEN: function handleConnectionOpen() {
    c19 = true;
    const id = AuthenticationStore.getId();
    if (id !== c34) {
      loadTabsForUser(id);
    }
    const obj = TabsExperiment;
    tabsExperimentEnabled = obj.getTabsExperimentEnabled("ChannelTabsStore.handleConnectionOpen");
    let flag = tabsExperimentEnabled !== tabsExperimentEnabled;
    if (flag) {
      if (tabsExperimentEnabled) {
        tabsExperimentEnabled = c19;
      }
      flag = true;
      if (tabsExperimentEnabled) {
        initializeTabs();
        flag = true;
      }
    }
    let tmp8 = flag;
    if (!tmp8) {
      tmp8 = tabsExperimentEnabled && initializeTabs() || tmp2;
      const tmp9 = tabsExperimentEnabled && initializeTabs() || tmp2;
    }
    return tmp8;
  },
  THREAD_DELETE: handleChannelDelete,
  LOGOUT: function handleLogout(isSwitchingAccount) {
    isSwitchingAccount = isSwitchingAccount.isSwitchingAccount;
    loadTabsForUser(null);
    const tmp3 = true !== isSwitchingAccount && null != c34;
    if (tmp3) {
      if (c34 in closure_33) {
        items = [c34];
        closure_33 = _objectWithoutProperties(closure_33, items.map(_toPropertyKey));
      }
    }
  },
  MULTI_ACCOUNT_REMOVE_ACCOUNT(userId) {
    userId = userId.userId;
    let flag = false;
    if (userId in closure_33) {
      items = [userId];
      closure_33 = _objectWithoutProperties(closure_33, items.map(_toPropertyKey));
      flag = true;
    }
    return flag;
  }
};
let f60732 = () => {
  let c15;
  const found = closure_13.find(f105917);
  let flag = false;
  if (closure_21) {
    flag = false;
    if (null != found) {
      const sum = found.index + -1;
      f60732 = sum;
      let closure_1 = tmp4;
      flag = false;
      if (null != found.entries[sum]) {
        let hasItem = null != closure_14;
        if (hasItem) {
          tabId = undefined;
          if (tabId != null) {
            tabId = tabId.tabId;
          }
          hasItem = tabId === closure_14;
        }
        if (hasItem) {
          hasItem = set.has(closure_14);
        }
        if (!hasItem) {
          tabId = null;
        }
        closure_13 = closure_13.map((id) => {
          let entries;
          let tmp = id;
          if (id.id === activeTabId) {
            const obj = { id: id.id, pinned: true === id.pinned, entries, index: f60733 };
            entries = id.entries;
            const merged = Object.assign(closure_1);
            tmp = obj;
          }
          return tmp;
        });
      }
    }
  }
  return flag;
};
let f60733 = () => {
  let c15;
  const found = closure_13.find(f105917);
  let flag = false;
  if (closure_21) {
    flag = false;
    if (null != found) {
      const sum = found.index + 1;
      f60733 = sum;
      let closure_1 = tmp4;
      flag = false;
      if (null != found.entries[sum]) {
        let hasItem = null != closure_14;
        if (hasItem) {
          tabId = undefined;
          if (tabId != null) {
            tabId = tabId.tabId;
          }
          hasItem = tabId === closure_14;
        }
        if (hasItem) {
          hasItem = set.has(closure_14);
        }
        if (!hasItem) {
          tabId = null;
        }
        closure_13 = closure_13.map((id) => {
          let entries;
          let tmp = id;
          if (id.id === activeTabId) {
            const obj = { id: id.id, pinned: true === id.pinned, entries, index: f60733 };
            entries = id.entries;
            const merged = Object.assign(closure_1);
            tmp = obj;
          }
          return tmp;
        });
      }
    }
  }
  return flag;
};
function handleNavigateRoute(arg0) {
  let c15;
  let replace;
  let routePath;
  let tmp;
  ({ routePath, replace } = arg0);
  let obj;
  let found;
  let entries;
  const tmp2 = closure_21;
  if (tmp2) {
    c17 = null;
    c18 = null;
    obj = { kind: "route", routePath, routeLabel: tmp };
    found = closure_13.find((id) => id.id === closure_1_14);
    if (null != found) {
      if ("route" === found.kind) {
        if (!replace) {
          if (found.pinned) {
            const routePath2 = found.routePath;
            const obj2 = obj(found[11]);
            const channelTabPage = obj2.getChannelTabPage(routePath2);
            const obj3 = obj(found[11]);
            const channelTabPage1 = obj3.getChannelTabPage(routePath);
          }
          return closure_30(obj);
        }
        const obj4 = obj(found[11]);
        if (obj4.isSameTabLocation(found, obj)) {
          return false;
        } else if (replace) {
          entries = found.entries;
          entries = entries.map((item, index) => {
            let tmp = item;
            if (index === found.index) {
              tmp = obj;
            }
            return tmp;
          });
          closure_13 = closure_13.map((id) => {
            let index;
            let tmp = id;
            if (id.id === activeTabId) {
              obj = { id: id.id, pinned: true === id.pinned, entries, index };
              index = found.index;
              const merged = Object.assign(obj);
              tmp = obj;
            }
            return tmp;
          });
        } else {
          let hasItem = null != closure_14;
          if (hasItem) {
            tabId = undefined;
            if (tabId != null) {
              tabId = tabId.tabId;
            }
            hasItem = tabId === closure_14;
          }
          if (hasItem) {
            hasItem = set.has(closure_14);
          }
          if (!hasItem) {
            tabId = null;
          }
          closure_13 = closure_13.map(f105907);
        }
      }
    }
    return closure_30(obj);
  } else {
    return false;
  }
}
function handleChannelSelect(arg0) {
  let channelId;
  let guildId;
  ({ channelId, guildId } = arg0);
  let tmp2 = null;
  const tmp = navigateTo;
  if (null != channelId) {
    tmp2 = null;
    if (!isStaticChannelRoute(channelId)) {
      const obj = { kind: "channel", channelId, guildId };
      if (guildId == null) {
        guildId = null;
      }
      tmp2 = obj;
    }
  }
  return tmp(tmp2);
}
const channelTabsStore = new ChannelTabsStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/tabs/ChannelTabsStore.tsx");

export default channelTabsStore;
