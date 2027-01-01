// Module ID: 14479
// Function ID: 14480
// Name: ChannelTabsStore
// Dependencies: [109, 32, 1249, 502, 5546, 5302, 5768, 1392, 1071, 5256, 5615, 14480, 1100, 14481, 504, 572, 2]

// Module 14479 (ChannelTabsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import router_utils from "router_utils" /* 1100 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import FrecencyDefault from "Frecency" /* 5615 */;
import TabsExperiment from "TabsExperiment" /* 14481 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1249 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import DefaultRouteStore from "DefaultRouteStore" /* 5546 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _null, _require;

let c10;
let tmp2;
let unpackModuleId;
const ChannelTabRoutes = tmp2(14480);
const f110737 = (arg0) => {
  const tmp = handleChannelSelect(arg0);
  const found = items.find((id) => id.id === closure_1_15);
  const hasItem = null != found && set.has(found.id) && setFirstPage(found);
  return false !== tmp || hasItem;
};
const f110739 = (id) => {
  let diff;
  if (id.id !== closure_2_15) {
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
const f110747 = (pinned) => pinned.pinned;
const f110748 = (pinned) => !pinned.pinned;
const f110750 = (id) => id.id === closure_1_15;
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
  set = new Set(closure_28.frequently);
  const keys = Object.keys(closure_28.usageHistory);
  for (const item10017 of keys) {
    if (!set.has(item10017)) {
      delete closure_28.usageHistory[item10017];
    }
    continue;
  }
}
function setFirstPage(found) {
  let flag;
  let obj;
  if ("route" === found.kind) {
    if (found.routePath === constants.FRIENDS) {
      set.add(found.id);
      flag = false;
    }
    return flag;
  }
  set.delete(found.id);
  flag = "channel" === found.kind && !isStaticChannelRoute(found.channelId);
  if (flag) {
    const channelId = found.channelId;
    closure_28.track(channelId);
    pruneOpenedChannels();
    closure_23 = closure_23.filter((location) => {
      obj = set(map[11]);
      return !obj.isSameTabLocation(location.location, obj);
    });
    flag = true;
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
  const obj2 = { id: String(+closure_17), pinned: false, entries: substr1, index: substr1.length - 1 };
  closure_17 = tmp13 + 1;
  let merged = Object.assign(routeTabForLocation);
  return obj2;
}
function getScrollPositionTabPrefix(arg0) {
  return "tab:" + arg0 + ":";
}
function forgetScrollPositions(set) {
  items = [...set];
  let closure_0 = items.map(getScrollPositionTabPrefix);
  function _loop(item10017) {
    closure_0 = item10017;
    if (closure_0.some((item) => closure_0.startsWith(item))) {
      map.delete(item10017);
    }
  }
  const keys = map.keys();
  for (const item10017 of keys) {
    let _loopResult = _loop(item10017);
    continue;
  }
}
function navigateTo(routeTabForLocation2) {
  let closure_14;
  let id;
  let obj;
  const tmp2 = tabsExperimentEnabled;
  if (tmp2) {
    let closure_18 = null;
    c19 = null;
    if (null == routeTabForLocation2) {
      return false;
    } else if (0 === items.length) {
      const tmp44 = createTab(routeTabForLocation2);
      items = [tmp44];
      id = tmp44.id;
    } else {
      const found = items.find((id) => id.id === id);
      if (null != found) {
        const obj2 = require("ChannelTabRoutes");
        if (!obj2.isSameTabLocation(found, routeTabForLocation2)) {
          let tmp13;
          const tmp6 = getHistoryStep(found, routeTabForLocation2);
          if (null != tmp6) {
            const found1 = items.find(f110750);
            let flag3 = false;
            if (tabsExperimentEnabled) {
              flag3 = false;
              if (null != found1) {
                const sum = found1.index + tmp6;
                let closure_1 = tmp35;
                flag3 = false;
                if (null != found1.entries[sum]) {
                  let hasItem = null != id;
                  if (hasItem) {
                    let tabId;
                    if (obj != null) {
                      tabId = obj.tabId;
                    }
                    hasItem = tabId === id;
                  }
                  if (hasItem) {
                    hasItem = set.has(id);
                  }
                  if (!hasItem) {
                    obj = null;
                  }
                  items = items.map((id) => {
                    let tmp = id;
                    if (id.id === closure_2_15) {
                      obj = { id: id.id, pinned: true === id.pinned, entries, index: sum };
                      entries = id.entries;
                      const merged = Object.assign(closure_1);
                      tmp = obj;
                    }
                    return tmp;
                  });
                }
              }
            }
            tmp13 = flag3;
          } else {
            let hasItem1 = null != id;
            if (hasItem1) {
              let tabId1;
              if (obj != null) {
                tabId1 = obj.tabId;
              }
              hasItem1 = tabId1 === id;
            }
            if (hasItem1) {
              hasItem1 = set.has(id);
            }
            if (!hasItem1) {
              obj = null;
            }
            if (found.pinned) {
              _require = routeTabForLocation2;
              const found2 = items.find((item) => {
                obj = routeTabForLocation2(dependencyMap[11]);
                return obj.isSameTabLocation(item, routeTabForLocation2);
              });
              if (null != found2) {
                ({ id: c19, id } = found2);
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
                    closure_18 = id;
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
                    const arraySpreadResult = HermesBuiltin.arraySpread(items1, mapped.filter(f110747), 0);
                    HermesBuiltin.arraySpread(items1, mapped.filter(f110748), arraySpreadResult);
                    _require = routeTabForLocation2;
                    items = items1.map(f110739);
                  }
                }
                const tmp19 = createTab(routeTabForLocation2);
                const items2 = [];
                items2[HermesBuiltin.arraySpread(items2, items, 0)] = tmp19;
                items = items2;
                if (null != id) {
                  obj = { tabId: tmp19.id, openerId: id, survivesSwitchToOpener: true };
                }
                id = tmp19.id;
              }
              tmp13 = tmp24;
            } else {
              _require = routeTabForLocation2;
              items = items.map(f110739);
            }
          }
          return tmp13;
        }
      }
      return false;
    }
  } else {
    return false;
  }
}
function getHistoryStep(found, routeTabForLocation2) {
  const obj = router_utils;
  if ("POP" === obj.getHistory().action) {
    const tmp2Result = ChannelTabRoutes;
    if (!tmp2Result.isSameTabLocation(found, routeTabForLocation2)) {
      items = [-1, 1];
      const iter = items[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp10 = found.entries[found.index + nextResult];
        if (null != tmp10) {
          let obj2 = ChannelTabRoutes;
          if (obj2.isSameTabLocation(tmp11, routeTabForLocation2)) {
            iter.return();
            return nextResult;
          }
        }
        continue;
      }
      return null;
    }
  }
  return null;
}
function initializeTabs() {
  let closure_14;
  let guildId;
  let guildId1;
  let guildId2;
  let routeTabForLocation2;
  const tmp2 = c21;
  if (tmp2) {
    let tmp50;
    if (0 === items.length) {
      const _window4 = window;
      const obj9 = routeTabForLocation2(14480);
      let routeTabForLocation = obj9.getRouteTabForLocation(window.location);
      if (null == routeTabForLocation) {
        const currentlySelectedChannelId = SelectedChannelStore.getCurrentlySelectedChannelId();
        let tmp58 = null;
        if (null != currentlySelectedChannelId) {
          tmp58 = null;
          if (!isStaticChannelRoute(currentlySelectedChannelId)) {
            const obj2 = { kind: "channel", channelId: currentlySelectedChannelId, guildId };
            guildId = SelectedGuildStore.getGuildId();
            if (guildId == null) {
              guildId = null;
            }
            tmp58 = obj2;
          }
        }
        routeTabForLocation = tmp58;
      }
      let flag4 = null != routeTabForLocation;
      if (flag4) {
        const tmp63 = createTab(routeTabForLocation);
        items = [tmp63];
        let id = tmp63.id;
        flag4 = true;
      }
      tmp50 = flag4;
    } else {
      tmp50 = trimToMaxTabs();
    }
    return tmp50;
  } else {
    let flag2;
    c21 = true;
    const _performance = performance;
    const tmp4 = trimToMaxTabs();
    const first = performance.getEntriesByType("navigation")[0];
    let type;
    if (first != null) {
      type = first.type;
    }
    if ("reload" === type) {
      if (items.some((id) => id.id === id)) {
        const _window3 = window;
        const obj7 = routeTabForLocation2(14480);
        let routeTabForLocation1 = obj7.getRouteTabForLocation(window.location);
        const tmp38 = navigateTo;
        if (null == routeTabForLocation1) {
          const currentlySelectedChannelId1 = SelectedChannelStore.getCurrentlySelectedChannelId();
          let tmp44 = null;
          if (null != currentlySelectedChannelId1) {
            tmp44 = null;
            if (!isStaticChannelRoute(currentlySelectedChannelId1)) {
              const obj3 = { kind: "channel", channelId: currentlySelectedChannelId1, guildId: guildId1 };
              guildId1 = SelectedGuildStore.getGuildId();
              if (guildId1 == null) {
                guildId1 = null;
              }
              tmp44 = obj3;
            }
          }
          routeTabForLocation1 = tmp44;
        }
        flag2 = false !== tmp38(routeTabForLocation1);
      }
      if (!flag2) {
        flag2 = tmp4;
      }
      return flag2;
    }
    const _window = window;
    if (window.location.pathname === constants.APP) {
      if (items.length > 1) {
        flag2 = false;
      }
    }
    let obj = routeTabForLocation2(14480);
    const _window2 = window;
    routeTabForLocation2 = obj.getRouteTabForLocation(window.location);
    if (null == routeTabForLocation2) {
      const currentlySelectedChannelId2 = SelectedChannelStore.getCurrentlySelectedChannelId();
      let tmp18 = null;
      if (null != currentlySelectedChannelId2) {
        tmp18 = null;
        if (!isStaticChannelRoute(currentlySelectedChannelId2)) {
          const obj4 = { kind: "channel", channelId: currentlySelectedChannelId2, guildId: guildId2 };
          guildId2 = SelectedGuildStore.getGuildId();
          if (guildId2 == null) {
            guildId2 = null;
          }
          tmp18 = obj4;
        }
      }
      routeTabForLocation2 = tmp18;
    }
    if (routeTabForLocation2 == null) {
      const obj5 = { pathname: DefaultRouteStore.defaultRoute };
      const tmp13Result = routeTabForLocation2(14480);
      routeTabForLocation2 = tmp13Result.getRouteTabForLocation(obj5);
    }
    flag2 = false;
    if (null != routeTabForLocation2) {
      const atResult = items.at(-1);
      if (null == atResult) {
        const tmp35 = createTab(routeTabForLocation2, null);
        const items1 = [];
        items1[HermesBuiltin.arraySpread(items1, items, 0)] = tmp35;
        items = items1;
        id = tmp35.id;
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
          const arraySpreadResult = HermesBuiltin.arraySpread(items2, mapped.filter(f110747), 0);
          HermesBuiltin.arraySpread(items2, mapped.filter(f110748), arraySpreadResult);
          items = items2;
        }
        flag2 = true;
        const tmp13Result2 = routeTabForLocation2(14480);
        if (!tmp13Result2.isSameTabLocation(atResult, routeTabForLocation2)) {
          items = items.map(f110739);
          flag2 = true;
        }
      }
    }
  }
}
function trimToMaxTabs() {
  let c16;
  let closure_14;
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
  let c16;
  let closure_14;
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
      let tmp8 = null != _null;
      if (tmp8) {
        const hasItem = set.has(_null.tabId) || set.has(_null.openerId);
        tmp8 = hasItem;
      }
      if (tmp8) {
        _null = null;
      }
      forgetScrollPositions(set);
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
  const entries = Object.entries(closure_28.usageHistory);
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
  if (null != c39) {
    let obj = {};
    let tmp = closure_38;
    let tmp2 = obj;
    let merged = Object.assign(closure_38);
    let tmp4 = c39;
    let tmp5 = getLoadedSavedTabs;
    obj[c39] = getLoadedSavedTabs();
    closure_38 = obj;
  }
  c39 = id;
  let tmp6 = null;
  if (null != id) {
    const tmp7 = closure_38;
    tmp6 = closure_38[id];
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
  items = [...mapped.filter(f110747), ...mapped.filter(f110748)];
  activeTabId = undefined;
  if (tmp6 != null) {
    activeTabId = tmp6.activeTabId;
  }
  if (activeTabId == null) {
    activeTabId = null;
  }
  closure_17 = items.reduce((acc, id) => {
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
  let c16 = null;
  new Set();
  closure_23 = [];
  map.clear();
  let openedChannels;
  let tmp16 = closure_28;
  const overwriteHistory = closure_28.overwriteHistory;
  if (tmp6 != null) {
    openedChannels = tmp6.openedChannels;
  }
  overwriteHistory(readSavedUsages(openedChannels));
  pruneOpenedChannels();
  c21 = false;
}
({ ME: c10, Routes: unpackModuleId } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
let items = [];
let activeTabId = null;
let c16 = null;
let closure_17 = 1;
let c18 = null;
let c19 = null;
let c20 = false;
let c21 = false;
let tabsExperimentEnabled = false;
let closure_23 = [];
let set = new Set();
let frequently = null;
let map = new Map();
let closure_27 = [];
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
let tmp5 = new FrecencyDefault(obj);
const seenTutorial = tmp5;
let closure_38 = {};
let c39 = null;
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
          tabsExperimentEnabled = closure_1_20;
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
    closure_38 = obj;
    c39 = null;
    loadTabsForUser(obj2.getId());
    const obj3 = TabsExperiment;
    tabsExperimentEnabled = obj3.getTabsExperimentEnabled("ChannelTabsStore.initialize");
    if (tabsExperimentEnabled !== tabsExperimentEnabled) {
      if (tabsExperimentEnabled) {
        tabsExperimentEnabled = c20;
      }
      if (tabsExperimentEnabled) {
        initializeTabs();
      }
    }
  }
  getState() {
    let obj;
    if (null == c39) {
      obj = closure_38;
    } else {
      obj = {};
      const merged = Object.assign(closure_38);
      obj[c39] = getLoadedSavedTabs();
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
    let found = items.find((id) => id.id === closure_1_18);
    if (found == null) {
      found = null;
    }
    return found;
  }
  getTabRefocusedFromPinned() {
    let found = items.find((id) => id.id === closure_1_19);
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
          tmp = "all" === map || index > findIndexResult;
          const tmp4 = "all" === map || index > findIndexResult;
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
          tmp = "all" === map || index > findIndexResult;
          const tmp4 = "all" === map || index > findIndexResult;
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
          tmp = "all" === map || index > findIndexResult;
          const tmp4 = "all" === map || index > findIndexResult;
        }
        return tmp;
      });
    }
    return items.length;
  }
  getRecentlyClosed() {
    return closure_23;
  }
  getFrequentlyOpenedChannelIds() {
    frequently = usageHistory.frequently;
    if (frequently !== frequently) {
      closure_27 = frequently.filter((item) => {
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
    return closure_27;
  }
  getAppStartRoute() {
    let activeTab = null;
    if (tabsExperimentEnabled) {
      activeTab = null;
      if (items.length > 1) {
        const self = this;
        activeTab = this.getActiveTab();
      }
    }
    let tmp3 = null;
    if (null != activeTab) {
      let obj;
      if ("route" === activeTab.kind) {
        obj = { path: activeTab.routePath, isPage: true };
        const obj2 = { path: activeTab.routePath, isPage: true };
      } else {
        let guildId = activeTab.guildId;
        const CHANNEL = unpackModuleId.CHANNEL;
        if (guildId == null) {
          guildId = authStore;
        }
        obj = { path: CHANNEL(guildId, activeTab.channelId), isPage: false };
      }
      tmp3 = obj;
    }
    return tmp3;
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
  getScrollPositionKey(arg0, arg1) {
    let combined;
    let activeTab = null;
    if (tabsExperimentEnabled) {
      const self = this;
      activeTab = this.getActiveTab();
    }
    if (null != activeTab) {
      const _HermesInternal2 = HermesInternal;
      const _HermesInternal3 = HermesInternal;
      combined = "" + "tab:" + activeTab.id + ":" + activeTab.index + ":" + arg0;
    } else {
      const _HermesInternal = HermesInternal;
      combined = "page:" + arg0;
    }
    return "" + combined + ":" + arg1;
  }
  getSavedScrollPosition(arg0) {
    return map.get(arg0);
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
    let id;
    let obj9;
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
        let min2Result;
        const _location = location.location;
        const pinned = location.pinned;
        const tmp27 = createTab;
        if ("route" === _location.kind) {
          const obj = { kind: "route", routePath: null, routeLabel: null };
          ({ routePath: obj3.routePath, routeLabel: obj3.routeLabel } = _location);
          obj4 = obj;
        } else {
          obj4 = { kind: "channel", channelId: null, guildId: null };
          ({ channelId: obj2.channelId, guildId: obj2.guildId } = _location);
        }
        const obj5 = { pinned: true === pinned };
        const merged = Object.assign(tmp27(obj4, undefined === location.sourceTabId ? id : location.sourceTabId));
        const length2 = items.filter((pinned) => pinned.pinned).length;
        const _Math = Math;
        if (true === pinned) {
          let index = location.index;
          const min2 = _Math.min;
          if (index == null) {
            index = length2;
          }
          min2Result = min2(index, length2);
        } else {
          let length3 = location.index;
          const max = _Math.max;
          const _Math2 = Math;
          if (length3 == null) {
            length3 = items.length;
          }
          min2Result = max(length2, min(length3, items.length));
        }
        items = [];
        const arraySpreadResult = HermesBuiltin.arraySpread(items, items.slice(0, min2Result), 0);
        items[arraySpreadResult] = obj5;
        HermesBuiltin.arraySpread(items, items.slice(min2Result), arraySpreadResult + 1);
        closure_23 = closure_23.filter((location) => {
          obj = set(map[11]);
          return !obj.isSameTabLocation(location.location, obj);
        });
        if (null == id) {
          id = obj5.id;
        } else if (true !== location.background) {
          id = obj5.id;
        }
        setFirstPage(obj5);
      }
    }
    return false;
  },
  CHANNEL_TABS_CLOSE: function handleCloseTab(tabId) {
    let c16;
    let closure_14;
    let id2;
    tabId = tabId.tabId;
    const tmp2 = tabsExperimentEnabled;
    if (tmp2) {
      const findIndexResult = items.findIndex((id) => id.id === tabId);
      if (-1 === findIndexResult) {
        return false;
      } else if (1 === items.length) {
        return false;
      } else {
        let obj2;
        if (items[findIndexResult].id === id2) {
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
          id2 = found.id;
        }
        items = items.filter((id) => id.id !== tabId);
        const _Set = Set;
        const items1 = [tabId];
        const self = this;
        const self2 = this;
        set = new Set(items1);
        let tmp22 = null != _null;
        if (tmp22) {
          const hasItem = set.has(_null.tabId) || set.has(_null.openerId);
          tmp22 = hasItem;
        }
        if (tmp22) {
          _null = null;
        }
        const _Set2 = Set;
        const items2 = [tabId];
        const self4 = this;
        const self3 = this;
        const set1 = new Set(items2);
        forgetScrollPositions(set1);
        set.delete(items[findIndexResult].id);
        if ("route" === items[findIndexResult].kind) {
          const obj = { kind: "route", routePath: null, routeLabel: null };
          ({ routePath: obj4.routePath, routeLabel: obj4.routeLabel } = items[findIndexResult]);
          obj2 = obj;
        } else {
          obj2 = { kind: "channel", channelId: null, guildId: null };
          ({ channelId: obj3.channelId, guildId: obj3.guildId } = items[findIndexResult]);
        }
        closure_23 = closure_23.filter((location) => {
          obj = set(map[11]);
          return !obj.isSameTabLocation(location.location, obj);
        });
        const items3 = [{ location: obj2, index: findIndexResult, pinned: items[findIndexResult].pinned }];
        const obj5 = { location: obj2, index: findIndexResult, pinned: items[findIndexResult].pinned };
        HermesBuiltin.arraySpread(items3, closure_23, 1);
        closure_23 = items3.slice(0, 10);
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_CLOSE_OTHERS: function handleCloseOtherTabs(tabId) {
    let c16;
    let closure_14;
    let tmp;
    tabId = tabId.tabId;
    set = undefined;
    map = undefined;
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
            tmp = "all" === map || index > findIndexResult;
            const tmp4 = "all" === map || index > findIndexResult;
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
        const _Map = Map;
        const self3 = this;
        const self4 = this;
        map = new Map(items.map((id, index) => {
          items = [id.id, index];
          return items;
        }));
        const hasItem = null != tabId && set.has(tabId);
        items = items.filter((id) => !set.has(id.id));
        let tmp10 = null != _null;
        if (tmp10) {
          const hasItem1 = set.has(_null.tabId) || set.has(_null.openerId);
          tmp10 = hasItem1;
        }
        if (tmp10) {
          _null = null;
        }
        forgetScrollPositions(set);
        const reversed = items.reverse();
        const item = reversed.forEach((id) => {
          let obj;
          let length = map.get(id.id);
          if (length == null) {
            length = items.length;
          }
          set.delete(id.id);
          if ("route" === id.kind) {
            const obj3 = { kind: "route", routePath: null, routeLabel: null };
            ({ routePath: obj2.routePath, routeLabel: obj2.routeLabel } = id);
            obj = obj3;
          } else {
            obj = { kind: "channel", channelId: null, guildId: null };
            ({ channelId: obj.channelId, guildId: obj.guildId } = id);
          }
          closure_23 = closure_23.filter((location) => {
            obj = set(map[11]);
            return !obj.isSameTabLocation(location.location, obj);
          });
          items = [{ location: obj, index: length, pinned: id.pinned }, ...closure_23];
          closure_23 = items.slice(0, 10);
        });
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
  CHANNEL_TABS_SAVE_SCROLL_POSITION: function handleSaveScrollPosition(key) {
    const scrollTop = key.scrollTop;
    map.delete(key.key);
    const result = map.set(key, scrollTop);
    if (map.size > 200) {
      const _delete = obj.delete;
      const iter = map.keys();
      _delete(iter.next().value);
    }
    return false;
  },
  CHANNEL_TABS_BACK: f110737,
  CHANNEL_TABS_FORWARD: f110737,
  CHANNEL_TABS_NAVIGATE_ROUTE: f110737,
  CHANNEL_SELECT: f110737,
  CHANNEL_DELETE: handleChannelDelete,
  CONNECTION_OPEN: function handleConnectionOpen() {
    c20 = true;
    const id = AuthenticationStore.getId();
    if (id !== c39) {
      loadTabsForUser(id);
    }
    const obj = TabsExperiment;
    tabsExperimentEnabled = obj.getTabsExperimentEnabled("ChannelTabsStore.handleConnectionOpen");
    let flag = tabsExperimentEnabled !== tabsExperimentEnabled;
    if (flag) {
      if (tabsExperimentEnabled) {
        tabsExperimentEnabled = c20;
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
    const tmp3 = true !== isSwitchingAccount && null != c39;
    if (tmp3) {
      if (c39 in closure_38) {
        items = [c39];
        closure_38 = _objectWithoutProperties(closure_38, items.map(_toPropertyKey));
      }
    }
  },
  MULTI_ACCOUNT_REMOVE_ACCOUNT(userId) {
    userId = userId.userId;
    let flag = false;
    if (userId in closure_38) {
      items = [userId];
      closure_38 = _objectWithoutProperties(closure_38, items.map(_toPropertyKey));
      flag = true;
    }
    return flag;
  }
};
let f64589 = () => {
  let c16;
  const found = closure_14.find(f110750);
  let flag = false;
  if (closure_22) {
    flag = false;
    if (null != found) {
      const sum = found.index + -1;
      f64589 = sum;
      let closure_1 = tmp4;
      flag = false;
      if (null != found.entries[sum]) {
        let hasItem = null != closure_15;
        if (hasItem) {
          tabId = undefined;
          if (tabId != null) {
            tabId = tabId.tabId;
          }
          hasItem = tabId === closure_15;
        }
        if (hasItem) {
          hasItem = set.has(closure_15);
        }
        if (!hasItem) {
          tabId = null;
        }
        closure_14 = closure_14.map((id) => {
          let tmp = id;
          if (id.id === closure_2_15) {
            obj = { id: id.id, pinned: true === id.pinned, entries, index: sum };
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
let f64590 = () => {
  let c16;
  const found = closure_14.find(f110750);
  let flag = false;
  if (closure_22) {
    flag = false;
    if (null != found) {
      const sum = found.index + 1;
      f64590 = sum;
      let closure_1 = tmp4;
      flag = false;
      if (null != found.entries[sum]) {
        let hasItem = null != closure_15;
        if (hasItem) {
          tabId = undefined;
          if (tabId != null) {
            tabId = tabId.tabId;
          }
          hasItem = tabId === closure_15;
        }
        if (hasItem) {
          hasItem = set.has(closure_15);
        }
        if (!hasItem) {
          tabId = null;
        }
        closure_14 = closure_14.map((id) => {
          let tmp = id;
          if (id.id === closure_2_15) {
            obj = { id: id.id, pinned: true === id.pinned, entries, index: sum };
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
  let replace;
  let routePath;
  let tmp;
  ({ routePath, replace } = arg0);
  let obj;
  let found;
  let entries;
  const tmp2 = closure_22;
  if (tmp2) {
    c18 = null;
    c19 = null;
    obj = { kind: "route", routePath, routeLabel: tmp };
    found = closure_14.find((id) => id.id === closure_1_15);
    if (null != found) {
      if ("route" === found.kind) {
        const tmp36 = closure_35(found, obj);
        if (null != tmp36) {
          const found1 = closure_14.find(f110750);
          let flag3 = false;
          if (closure_22) {
            flag3 = false;
            if (null != found1) {
              const sum = found1.index + tmp36;
              let closure_1 = tmp26;
              flag3 = false;
              if (null != found1.entries[sum]) {
                let hasItem = null != closure_15;
                if (hasItem) {
                  let tabId;
                  if (c16 != null) {
                    tabId = c16.tabId;
                  }
                  hasItem = tabId === closure_15;
                }
                if (hasItem) {
                  hasItem = set.has(closure_15);
                }
                if (!hasItem) {
                  c16 = null;
                }
                closure_14 = closure_14.map((id) => {
                  let tmp = id;
                  if (id.id === closure_2_15) {
                    obj = { id: id.id, pinned: true === id.pinned, entries, index: sum };
                    entries = id.entries;
                    const merged = Object.assign(closure_1);
                    tmp = obj;
                  }
                  return tmp;
                });
              }
            }
          }
          return flag3;
        } else {
          if (!replace) {
            if (found.pinned) {
              const routePath2 = found.routePath;
              const obj2 = obj(found[11]);
              const channelTabPage = obj2.getChannelTabPage(routePath2);
              const obj3 = obj(found[11]);
              const channelTabPage1 = obj3.getChannelTabPage(routePath);
            }
            return closure_34(obj);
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
            closure_14 = closure_14.map((id) => {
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
            let hasItem1 = null != closure_15;
            if (hasItem1) {
              let tabId1;
              if (c16 != null) {
                tabId1 = c16.tabId;
              }
              hasItem1 = tabId1 === closure_15;
            }
            if (hasItem1) {
              hasItem1 = set.has(closure_15);
            }
            if (!hasItem1) {
              c16 = null;
            }
            closure_14 = closure_14.map(f110739);
          }
        }
      }
    }
    return closure_34(obj);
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
let result = size.fileFinishedImporting("modules/tabs/ChannelTabsStore.tsx");

export default channelTabsStore;
