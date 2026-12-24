// Module ID: 5541
// Function ID: 5542
// Name: NavigationRouteUtils
// Dependencies: [32, 19, 5542, 1510, 1273, 5543, 10023, 5973, 5989, 2]
// Exports: coerceChannelSecondaryViewChatRoute, coerceICYMIRoute, coerceModalRoute, coerceSidebarRoute, getCurrentNavigationRouteName, getCurrentRouteParents, getICYMIRouteIfActive, getOpenModalKey, getSelectedChannelFromRoute, getSelectedGuildFromRoute, getTabsRouteIfActive, isGuildsOnTopOfTabs, navigateToChannel, navigateToContextMenuCommands, navigateToCreateThread, navigateToNewGroupDM, navigateToRootTab, popAllModals, popModalsAboveKey, popScreens, pushModal, resetToAuthRoute, routesBelowFirstRemoved, setHomeDrawerState, useCurrentNavigationRouteName, useIsModalOpen, useOpenModalKey

// Module 5541 (NavigationRouteUtils)
import v1 from "v1" /* 1273 */;
import Link from "Link" /* 1510 */;
import RootNavigationRef from "RootNavigationRef" /* 5542 */;
import ChatInputUtils from "ChatInputUtils" /* 5989 */;
import react_nativeDefault from "react-native" /* 10023 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_4;
let hasOwnProperty;
let tmp;
const Types = tmp(5973);
function modalRoutesAboveMain(routes) {
  const items = [];
  const substr = routes.slice(1);
  const iter = substr[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if ("modal" !== nextResult.name) {
      iter.return();
      break;
    } else {
      let arr = items.push(tmp3);
      continue;
    }
    return items;
  }
}
function coerceMainRoute(findLastResult) {
  if (null != findLastResult) {
    if ("main" === findLastResult.name) {
      return findLastResult;
    }
  }
}
function coerceChannelRoute(currentRoute) {
  if (null != currentRoute) {
    if ("channel" === currentRoute.name) {
      return currentRoute;
    }
  }
}
function coerceTabsRoute(item10086) {
  if (null != item10086) {
    if ("tabs" === item10086.name) {
      return item10086;
    }
  }
}
function coerceGuildsRoute(currentRoute) {
  if (null != currentRoute) {
    return currentRoute;
  }
}
function isModalOpen(voiceChannelKey) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const rootState = rootNavigationRef.getRootState();
      if (null == rootState) {
        return false;
      } else {
        let tmp5;
        if (null == voiceChannelKey) {
          tmp5 = null != tmp2;
        } else if (typeof voiceChannelKey === "string") {
          let key;
          if (tmp2 != null) {
            const params2 = tmp2.params;
            if (params2 != null) {
              const modal2 = params2.modal;
              if (modal2 != null) {
                key = modal2.key;
              }
            }
          }
          tmp5 = key === voiceChannelKey;
        } else {
          let tmp4;
          if (tmp2 != null) {
            const params = tmp2.params;
            if (params != null) {
              const modal = params.modal;
              if (modal != null) {
                tmp4 = modal.modal;
              }
            }
          }
          tmp5 = tmp4 === voiceChannelKey;
        }
        return tmp5;
      }
    }
  }
  return false;
}
({ useLayoutEffect: closure_4, useState: hasOwnProperty } = react);
const set = new Set(["friends", "sidebar", "message-requests", "modal", "search"]);
const result = size.fileFinishedImporting("modules/main_tabs_v2/helpers/NavigationRouteUtils.native.tsx");
function popModal(c3, onExited) {
  let index;
  let obj3;
  let obj4;
  let obj5;
  let routes;
  _require = c3;
  const obj = require("RootNavigationRef");
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      let flag;
      const rootState = rootNavigationRef.getRootState();
      ({ routes, index } = rootState);
      let substr = routes;
      if (index > -1) {
        while (true) {
          let tmp5;
          let tmp3 = routes[index];
          if (null != tmp3) {
            if ("modal" === tmp3.name) {
              tmp5 = tmp3;
            }
          }
          if (null == c3) {
            if (null != c3) {
              index = index - 1;
              substr = routes;
            } else if (null != tmp5) {
              break;
            }
            break;
          } else {
            let key;
            if (tmp5 != null) {
              let params = tmp5.params;
              if (params != null) {
                let modal = params.modal;
                if (modal != null) {
                  key = modal.key;
                }
              }
            }
            if (key === c3) {
              break;
            }
          }
          let arr2 = routes;
          if (null != onExited) {
            let items = [];
            let arraySpreadResult = HermesBuiltin.arraySpread(items, routes, 0);
            let obj2 = { params: obj3 };
            let merged = Object.assign(tmp5);
            obj3 = { modal: obj4 };
            let merged1 = Object.assign(tmp5.params);
            obj4 = { callbacks: obj5 };
            let merged2 = Object.assign(tmp5.params.modal);
            obj5 = { onExited };
            let merged3 = Object.assign(tmp5.params.modal.callbacks);
            items[index] = obj2;
            let dispatch2 = rootNavigationRef.dispatch;
            let CommonActions2 = require("Link").CommonActions;
            let obj6 = { routes: items, index: rootState.index };
            let reset2 = CommonActions2.reset;
            let merged4 = Object.assign(rootState);
            let dispatch2Result = dispatch2(reset2(obj6));
            arr2 = items;
          }
          substr = arr2.slice(0, index);
        }
      }
      if (substr === rootState.routes) {
        flag = false;
        if (null != onExited) {
          const resolved = Promise.resolve();
          resolved.then(() => onExited());
          flag = false;
        }
      } else if (null == onExited) {
        const dispatch = rootNavigationRef.dispatch;
        const CommonActions = require("Link").CommonActions;
        const reset = CommonActions.reset;
        const obj7 = { routes: substr, index: substr.length - 1 };
        const merged5 = Object.assign(rootState);
        dispatch(reset(obj7));
        flag = true;
      } else {
        const resolved1 = Promise.resolve();
        resolved1.then(() => popModal(closure_0));
        flag = true;
      }
      return flag;
    }
  }
  if (null != onExited) {
    const resolved2 = Promise.resolve();
    resolved2.then(() => onExited());
  }
  return false;
}

export function navigateToChannel(channelId) {
  let conjureListFromChannels;
  let guildId;
  let messageId;
  let obj3;
  let obj5;
  let replaceChannelAndFixRoot;
  let subRouteId;
  let tmp2Result2;
  ({ channelId, guildId, messageId, subRouteId, conjureListFromChannels, replaceChannelAndFixRoot } = channelId);
  if (replaceChannelAndFixRoot === undefined) {
    replaceChannelAndFixRoot = false;
  }
  let flag = channelId.openChannel;
  if (flag === undefined) {
    flag = false;
  }
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      if (false !== replaceChannelAndFixRoot) {
        if (!flag) {
          return true;
        }
      }
      const rootState = rootNavigationRef.getRootState();
      if (replaceChannelAndFixRoot) {
        const tmp17 = coerceMainRoute(rootState.routes[0]);
        if (null != tmp17) {
          if (null != tmp17.state) {
            let obj4;
            const tmp53 = coerceChannelRoute(tmp17.state.routes[tmp17.state.index]);
            if (null != tmp53) {
              const obj2 = { params: obj3 };
              const merged = Object.assign(tmp53);
              obj4 = obj2;
              obj3 = { channelId, guildId, messageId, subRouteId };
            } else {
              let combined = channelId;
              if (channelId == null) {
                const _HermesInternal2 = HermesInternal;
                const tmp2Result = v1;
                combined = "channel-" + tmp2Result.v4();
              }
              obj4 = { name: "channel", key: combined, params: obj5 };
              obj5 = { channelId, guildId, messageId, subRouteId };
            }
            let tmp23 = null;
            const routes = tmp17.state.routes;
            for (const item10086 of routes) {
              let state;
              let tmp27 = coerceTabsRoute(item10086);
              tmp23 = tmp27;
              if (null != tmp27) {
                obj13.return();
                break;
              }
              if (tmp23 != null) {
                state = tmp23.state;
              }
              if (null != tmp23) {
                if (null != state) {
                  let obj6 = { routes: items };
                  let merged1 = Object.assign(state);
                  let items = [];
                  let arraySpreadResult = HermesBuiltin.arraySpread(items, state.routes, 0);
                  let obj7 = { state: obj6 };
                  let merged2 = Object.assign(tmp23);
                  let tmp62 = obj7;
                  if (0 !== obj6.index) {
                    obj6.index = 0;
                  }
                  let tmp32 = coerceGuildsRoute(obj6.routes[0]);
                  let tmp33 = null == tmp32;
                  if (!tmp33) {
                    let params = tmp32.params;
                    let guildId1;
                    if (params != null) {
                      guildId1 = params.guildId;
                    }
                    let tmp35 = guildId1 === guildId;
                    if (tmp35) {
                      let params2 = tmp32.params;
                      let channelId1;
                      if (params2 != null) {
                        channelId1 = params2.channelId;
                      }
                      tmp35 = channelId1 === channelId;
                    }
                    tmp33 = tmp35;
                  }
                  if (!tmp33) {
                    let obj8 = { params: obj9 };
                    let routes2 = obj6.routes;
                    let merged3 = Object.assign(tmp32);
                    let obj9 = { guildId, channelId, drawerOpen: false };
                    routes2[0] = obj8;
                  }
                  let obj10 = { state: obj11 };
                  let merged4 = Object.assign(tmp17);
                  let obj11 = { routes: items1, index: 1 };
                  let merged5 = Object.assign(tmp17.state);
                  let items1 = [tmp62, obj4];
                  let dispatch2 = rootNavigationRef.dispatch;
                  let CommonActions2 = Link.CommonActions;
                  let obj12 = { routes: items2, index: 0 };
                  let reset = CommonActions2.reset;
                  let merged6 = Object.assign(rootState);
                  let items2 = [obj10];
                  let dispatch2Result = dispatch2(reset(obj12));
                  let flag5 = true;
                  return true;
                }
              }
              return false;
            }
          }
        }
        return false;
      } else {
        const tmp6 = coerceChannelRoute(rootNavigationRef.getCurrentRoute());
        if (null != tmp6) {
          if (tmp6.params.channelId === channelId) {
            if (tmp6.params.subRouteId === subRouteId) {
              const dispatch = rootNavigationRef.dispatch;
              const obj14 = { source: tmp6.key };
              const CommonActions = tmp2(1510).CommonActions;
              const obj15 = { channelId, guildId, messageId, subRouteId };
              const merged7 = Object.assign(CommonActions.setParams(obj15));
              dispatch(obj14);
            }
            return true;
          }
        }
        let tmp7 = conjureListFromChannels;
        const navigate = rootNavigationRef.navigate;
        const obj16 = { channelId, guildId, messageId, subRouteId, screenKey: "channel-" + tmp2Result2.v4() };
        if (conjureListFromChannels) {
          tmp7 = { conjureListFromChannels };
          const obj17 = { conjureListFromChannels };
        }
        const merged8 = Object.assign(tmp7);
        const _HermesInternal = HermesInternal;
        tmp2Result2 = v1;
        navigate("channel", obj16);
      }
    }
  }
  return false;
}
export function navigateToRootTab(drawerOpen) {
  let channelId;
  let forceNavigate;
  let guildId;
  let icymiScreen;
  let obj3;
  let screen;
  let tmp2Result4;
  let obj = icymiScreen(5542);
  const rootNavigationRef = obj.getRootNavigationRef();
  ({ screen, forceNavigate } = drawerOpen);
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      if (null != screen) {
        if (!forceNavigate) {
          const currentRoute = rootNavigationRef.getCurrentRoute();
          let name;
          if (currentRoute != null) {
            name = currentRoute.name;
          }
          forceNavigate = name !== screen;
        }
        if ("guilds" === screen) {
          ({ guildId, channelId } = drawerOpen);
          if (forceNavigate) {
            let obj2 = { screen, params: obj3 };
            obj3 = { guildId, channelId, drawerOpen: drawerOpen.drawerOpen };
            const tmp2Result = icymiScreen(5542);
            const rootNavigationRef1 = tmp2Result.getRootNavigationRef();
            if (null != rootNavigationRef1) {
              if (rootNavigationRef1.isReady()) {
                if (tmp4) {
                  const rootState = rootNavigationRef1.getRootState();
                  const obj4 = { name: "tabs", key: "tabs-" + tmp2Result4.v4(), params: obj2 };
                  const wrapRouteForRootNavigator = icymiScreen(5543).wrapRouteForRootNavigator;
                  icymiScreen(5543);
                  const _HermesInternal = HermesInternal;
                  const items = [obj4];
                  const items1 = [];
                  tmp2Result4 = icymiScreen(1273);
                  const arraySpreadResult = HermesBuiltin.arraySpread(items1, wrapRouteForRootNavigator(items), 0);
                  HermesBuiltin.arraySpread(items1, modalRoutesAboveMain(rootState.routes), arraySpreadResult);
                  const dispatch2 = rootNavigationRef1.dispatch;
                  const CommonActions2 = tmp2(1510).CommonActions;
                  const reset = CommonActions2.reset;
                  const obj5 = { routes: items1, index: items1.length - 1 };
                  const merged = Object.assign(rootState);
                  dispatch2(reset(obj5));
                } else {
                  rootNavigationRef1.navigate("tabs", obj2, { pop: true });
                }
              }
            }
          } else {
            const dispatch = rootNavigationRef.dispatch;
            let CommonActions = tmp2(1510).CommonActions;
            const obj6 = { guildId, channelId, drawerOpen: drawerOpen.drawerOpen };
            dispatch(CommonActions.setParams(obj6));
          }
        } else if ("notifications" === screen) {
          if (forceNavigate) {
            rootNavigationRef.navigate("tabs", { screen: "notifications" }, { pop: true });
          }
        } else if ("icymi" === screen) {
          if (forceNavigate) {
            rootNavigationRef.navigate("tabs", { screen: "icymi" }, { pop: true });
            icymiScreen = drawerOpen.icymiScreen;
            const tmp8 = null != icymiScreen && "icymi-screen" !== icymiScreen;
            if (tmp8) {
              rootNavigationRef.dispatch(() => {
                let obj2;
                const CommonActions = Link.CommonActions;
                const obj = { screen: "icymi", params: obj2 };
                obj2 = { screen: icymiScreen };
                return CommonActions.navigate("tabs", obj);
              });
            }
          }
        }
        return true;
      }
    }
  }
  return false;
}
export function resetToAuthRoute() {
  let obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let flag = !(null == rootNavigationRef || !rootNavigationRef.isReady());
  null == rootNavigationRef || !rootNavigationRef.isReady();
  if (flag) {
    rootNavigationRef.dispatch(() => {
      const CommonActions = require("Link").CommonActions;
      const reset = CommonActions.reset;
      const obj = require("getInitialNavigationState");
      return reset(obj.getInitialAuthState());
    });
    flag = true;
  }
  return flag;
}
export function pushModal(trigger) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  const obj3 = react_nativeDefault;
  let runningTTIAutomationResult = obj3.runningTTIAutomation();
  let tmp4 = null == rootNavigationRef || !rootNavigationRef.isReady();
  if (!tmp4) {
    if (runningTTIAutomationResult) {
      runningTTIAutomationResult = trigger.trigger !== tmp(5973).ModalOpenTrigger.USER_INTERACTION;
    }
    tmp4 = runningTTIAutomationResult;
  }
  let flag = !tmp4;
  if (flag) {
    const tmpResult = ChatInputUtils;
    tmpResult.dismissKeyboard();
    rootNavigationRef.navigate("modal", trigger);
    flag = true;
  }
  return flag;
}
export { modalRoutesAboveMain };
export function routesBelowFirstRemoved(routes, items) {
  const findIndexResult = routes.findIndex(items);
  if (-1 !== findIndexResult) {
    return routes.slice(0, findIndexResult);
  }
}
export { popModal };
export function popModalsAboveKey(voiceChannelKey) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const tmpResult = RootNavigationRef;
      const rootNavigationRef1 = tmpResult.getRootNavigationRef();
      let tmp3;
      if (null != rootNavigationRef1) {
        if (rootNavigationRef1.isReady()) {
          const rootState = rootNavigationRef1.getRootState();
          if (null != rootState) {
            let tmp6;
            if (null != rootState.routes[rootState.index]) {
              if ("modal" === rootState.routes[rootState.index].name) {
                tmp6 = tmp5;
              }
            }
            let key;
            if (tmp6 != null) {
              const params = tmp6.params;
              if (params != null) {
                const modal = params.modal;
                if (modal != null) {
                  key = modal.key;
                }
              }
            }
            tmp3 = key;
          }
        }
      }
      if (tmp3 === voiceChannelKey) {
        return false;
      } else {
        const rootState1 = rootNavigationRef.getRootState();
        const routes = rootState1.routes;
        let num2 = 0;
        let num = -1;
        if (0 < routes.length) {
          while (true) {
            let tmp9 = routes[num2];
            let tmp11;
            if (null != tmp9) {
              if ("modal" === tmp9.name) {
                tmp11 = tmp9;
              }
            }
            let key1;
            if (tmp11 != null) {
              let params2 = tmp11.params;
              if (params2 != null) {
                let modal2 = params2.modal;
                if (modal2 != null) {
                  key1 = modal2.key;
                }
              }
            }
            num = num2;
            if (key1 === voiceChannelKey) {
              break;
            } else {
              let sum = num2 + 1;
              num2 = sum;
              num = -1;
              if (sum >= routes.length) {
                break;
              }
            }
          }
        }
        if (-1 !== num) {
          if (num !== routes.length - 1) {
            const substr = routes.slice(0, num + 1);
            const dispatch = rootNavigationRef.dispatch;
            const CommonActions = Link.CommonActions;
            const reset = CommonActions.reset;
            const obj2 = { routes: substr, index: num };
            const merged = Object.assign(rootState1);
            dispatch(reset(obj2));
            return true;
          }
        }
        return false;
      }
    }
  }
  return false;
}
export function popAllModals() {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const rootState = rootNavigationRef.getRootState();
      const routes = rootState.routes;
      const findIndexResult = routes.findIndex((name) => set.has(name.name));
      let substr;
      if (-1 !== findIndexResult) {
        substr = routes.slice(0, findIndexResult);
      }
      let flag = null != substr;
      if (flag) {
        const dispatch = rootNavigationRef.dispatch;
        const CommonActions = Link.CommonActions;
        const reset = CommonActions.reset;
        const obj2 = { routes: substr, index: substr.length - 1 };
        const merged = Object.assign(rootState);
        dispatch(reset(obj2));
        flag = true;
      }
      return flag;
    }
  }
  return false;
}
export function getSelectedGuildFromRoute() {
  let index;
  let routes;
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let rootState;
  if (rootNavigationRef != null) {
    rootState = rootNavigationRef.getRootState();
  }
  if (null != rootState) {
    let tmp2;
    if (null != rootState.routes[rootState.index]) {
      if ("main" === rootState.routes[rootState.index].name) {
        tmp2 = tmp9;
      }
    }
    if (null != tmp2) {
      const state = tmp2.state;
      if (null != state) {
        let tmp4;
        if (null != state.routes[state.index]) {
          if ("channel" === state.routes[state.index].name) {
            tmp4 = tmp3;
          }
        }
        if (null != tmp4) {
          return tmp4.params.guildId;
        } else {
          let tmp5;
          if (null != state.routes[state.index]) {
            if ("tabs" === state.routes[state.index].name) {
              tmp5 = tmp10;
            }
          }
          if (null != tmp5) {
            const state2 = tmp5.state;
            if (null != state2) {
              ({ index, routes } = state2);
              if (index == null) {
                index = -1;
              }
              let tmp7;
              if (null != routes[index]) {
                if ("guilds" === routes[index].name) {
                  tmp7 = tmp6;
                }
              }
              let guildId;
              if (tmp7 != null) {
                const params = tmp7.params;
                if (params != null) {
                  guildId = params.guildId;
                }
              }
              return guildId;
            }
          }
        }
      }
    }
  }
}
export function getSelectedChannelFromRoute() {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    let currentRoute;
    if (rootNavigationRef != null) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
    let tmp2;
    if (null != currentRoute) {
      if ("channel" === currentRoute.name) {
        tmp2 = currentRoute;
      }
    }
    if (null != tmp2) {
      return tmp2.params.channelId;
    } else {
      let tmp3;
      if (null != currentRoute) {
        if ("guilds" === currentRoute.name) {
          tmp3 = currentRoute;
        }
      }
      let tmp4;
      if (null != tmp3) {
        const params = tmp3.params;
        let channelId;
        if (params != null) {
          channelId = params.channelId;
        }
        tmp4 = channelId;
      }
      return tmp4;
    }
  }
}
export function navigateToNewGroupDM(channelId, locationPage) {
  let obj3;
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let flag = null != rootNavigationRef;
  if (flag) {
    const obj2 = { screen: "gdm", params: obj3 };
    obj3 = { channelId, locationPage };
    rootNavigationRef.navigate("friends", obj2);
    flag = true;
  }
  return flag;
}
export function navigateToCreateThread(guild_id, id) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let flag = null != rootNavigationRef;
  if (flag) {
    flag = true;
    if (rootNavigationRef != null) {
      const navigate = rootNavigationRef.navigate;
      const obj2 = { guildId: guild_id, channelId: id, showCreateThread: true, screenKey: Types.CREATE_THREAD_SCREEN_KEY };
      navigate("channel", obj2);
      flag = true;
    }
  }
  return flag;
}
export function navigateToContextMenuCommands(params) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let flag = null != rootNavigationRef;
  if (flag) {
    const obj2 = { screen: "root", params };
    rootNavigationRef.navigate("context-menu-commands", obj2);
    flag = true;
  }
  return flag;
}
export function popScreens(arg0) {
  _require = arg0;
  let obj = require("RootNavigationRef");
  const rootNavigationRef = obj.getRootNavigationRef();
  let flag = null != rootNavigationRef;
  if (flag) {
    rootNavigationRef.dispatch(() => {
      let diff;
      const rootState = rootNavigationRef.getRootState();
      const items = [...rootState.routes];
      if (closure_0 > 0) {
        do {
          let arr = items.pop();
          diff = closure_0 - 1;
          closure_0 = diff;
        } while (diff > 0);
      }
      const CommonActions = Link.CommonActions;
      const reset = CommonActions.reset;
      const obj = { routes: items };
      const merged = Object.assign(rootState);
      return reset(obj);
    });
    flag = true;
  }
  return flag;
}
export { coerceMainRoute };
export { coerceChannelRoute };
export function coerceChannelSecondaryViewChatRoute(name) {
  if (null != name) {
    if ("channel-secondary-view-chat" === name.name) {
      return name;
    }
  }
}
export function coerceSidebarRoute(name) {
  if (null != name) {
    if ("sidebar" === name.name) {
      return name;
    }
  }
}
export { coerceTabsRoute };
export { coerceGuildsRoute };
export function coerceICYMIRoute(name) {
  if (null != name) {
    if ("icymi" === name.name) {
      return name;
    }
  }
}
export function coerceModalRoute(name) {
  if (null != name) {
    if ("modal" === name.name) {
      return name;
    }
  }
}
export { isModalOpen };
export function useIsModalOpen(CHECKPOINT_MODAL_KEY) {
  let closure_1;
  let first;
  let closure_0 = CHECKPOINT_MODAL_KEY;
  [first, closure_1] = closure_5(() => isModalOpen(CHECKPOINT_MODAL_KEY));
  const items = [CHECKPOINT_MODAL_KEY];
  closure_4(() => {
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      return rootNavigationRef.addListener("state", () => {
        closure_1_1(isModalOpen(CHECKPOINT_MODAL_KEY));
      });
    }
  }, items);
  return first;
}
export function getOpenModalKey() {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const rootState = rootNavigationRef.getRootState();
      if (null != rootState) {
        let tmp3;
        if (null != rootState.routes[rootState.index]) {
          if ("modal" === rootState.routes[rootState.index].name) {
            tmp3 = tmp2;
          }
        }
        let key;
        if (tmp3 != null) {
          const params = tmp3.params;
          if (params != null) {
            const modal = params.modal;
            if (modal != null) {
              key = modal.key;
            }
          }
        }
        return key;
      }
    }
  }
}
export function useOpenModalKey() {
  let closure_0;
  let first;
  [first, closure_0] = closure_5(() => {
    const obj = closure_0(dependencyMap[2]);
    const rootNavigationRef = obj.getRootNavigationRef();
    let tmp;
    if (null != rootNavigationRef) {
      if (rootNavigationRef.isReady()) {
        const rootState = rootNavigationRef.getRootState();
        if (null != rootState) {
          let tmp4;
          if (null != rootState.routes[rootState.index]) {
            if ("modal" === rootState.routes[rootState.index].name) {
              tmp4 = tmp3;
            }
          }
          let key;
          if (tmp4 != null) {
            const params = tmp4.params;
            if (params != null) {
              const modal = params.modal;
              if (modal != null) {
                key = modal.key;
              }
            }
          }
          tmp = key;
        }
      }
    }
    return tmp;
  });
  const tmp3 = closure_4(() => {
    let obj = RootNavigationRef;
    let rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      return rootNavigationRef.addListener("state", () => {
        const obj = closure_0(dependencyMap[2]);
        const rootNavigationRef = obj.getRootNavigationRef();
        let tmp2;
        const tmp = closure_1_0;
        if (null != rootNavigationRef) {
          if (rootNavigationRef.isReady()) {
            const rootState = rootNavigationRef.getRootState();
            if (null != rootState) {
              let tmp5;
              if (null != rootState.routes[rootState.index]) {
                if ("modal" === rootState.routes[rootState.index].name) {
                  tmp5 = tmp4;
                }
              }
              let key;
              if (tmp5 != null) {
                const params = tmp5.params;
                if (params != null) {
                  const modal = params.modal;
                  if (modal != null) {
                    key = modal.key;
                  }
                }
              }
              tmp2 = key;
            }
          }
        }
        tmp(tmp2);
      });
    }
  }, []);
  return first;
}
export function getCurrentNavigationRouteName() {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const currentRoute = rootNavigationRef.getCurrentRoute();
      let name;
      if (currentRoute != null) {
        name = currentRoute.name;
      }
      return name;
    }
  }
}
export function useCurrentNavigationRouteName() {
  let closure_0;
  let first;
  [first, closure_0] = closure_5(() => {
    const obj = closure_0(dependencyMap[2]);
    const rootNavigationRef = obj.getRootNavigationRef();
    let tmp;
    if (null != rootNavigationRef) {
      if (rootNavigationRef.isReady()) {
        const currentRoute = rootNavigationRef.getCurrentRoute();
        let name;
        if (currentRoute != null) {
          name = currentRoute.name;
        }
        tmp = name;
      }
    }
    return tmp;
  });
  closure_4(() => {
    let obj = RootNavigationRef;
    let rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      return rootNavigationRef.addListener("state", () => {
        const obj = closure_0(dependencyMap[2]);
        const rootNavigationRef = obj.getRootNavigationRef();
        let tmp2;
        const tmp = closure_1_0;
        if (null != rootNavigationRef) {
          if (rootNavigationRef.isReady()) {
            const currentRoute = rootNavigationRef.getCurrentRoute();
            let name;
            if (currentRoute != null) {
              name = currentRoute.name;
            }
            tmp2 = name;
          }
        }
        tmp(tmp2);
      });
    }
  }, []);
  return first;
}
export function getCurrentRouteParents() {
  let index;
  let index2;
  let index3;
  let routes;
  let routes2;
  let routes3;
  let state2;
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const rootState = rootNavigationRef.getRootState();
      let state1;
      if (rootState != null) {
        ({ index, routes } = rootState);
        if (index == null) {
          index = 0;
        }
        state1 = routes[index].state;
      }
      const items = [];
      let tmp3 = rootState;
      let tmp4 = rootState;
      if (null != state1) {
        do {
          let arr = items.push(tmp3);
          ({ index: index2, routes: routes2 } = tmp3);
          if (index2 == null) {
            index2 = 0;
          }
          let state = routes2[index2].state;
          state2 = undefined;
          if (state != null) {
            ({ index: index3, routes: routes3 } = state);
            if (index3 == null) {
              index3 = 0;
            }
            state2 = routes3[index3].state;
          }
          tmp3 = state;
          tmp4 = state;
        } while (null != state2);
      }
      if (null != tmp4) {
        items.push(tmp4);
      }
      return items;
    }
  }
  return [];
}
export function getTabsRouteIfActive(arg0) {
  let tmp2;
  if (null != arg0.routes[arg0.index]) {
    if ("main" === arg0.routes[arg0.index].name) {
      tmp2 = tmp;
    }
  }
  let state;
  if (tmp2 != null) {
    state = tmp2.state;
  }
  if (null != state) {
    let num = tmp2.state.index;
    const routes = tmp2.state.routes;
    if (num == null) {
      num = 0;
    }
    let tmp5;
    if (null != routes[num]) {
      if ("tabs" === routes[num].name) {
        tmp5 = tmp4;
      }
    }
    return tmp5;
  }
}
export function isGuildsOnTopOfTabs() {
  let index;
  let routes;
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let rootState;
  if (rootNavigationRef != null) {
    rootState = rootNavigationRef.getRootState();
  }
  let found;
  if (rootState != null) {
    const routes1 = rootState.routes;
    const mapped = routes1.map(coerceMainRoute);
    found = mapped.find((item) => null != item);
  }
  let found1;
  if (found != null) {
    const state = found.state;
    if (state != null) {
      const routes2 = state.routes;
      const mapped1 = routes2.map(coerceTabsRoute);
      found1 = mapped1.find((item) => null != item);
    }
  }
  let state1;
  if (found1 != null) {
    state1 = found1.state;
  }
  let tmp7 = null == state1;
  if (!tmp7) {
    ({ index, routes } = state1);
    if (index == null) {
      index = 0;
    }
    let tmp9;
    if (null != routes[index]) {
      if ("guilds" === routes[index].name) {
        tmp9 = tmp8;
      }
    }
    tmp7 = null != tmp9;
  }
  return tmp7;
}
export function getICYMIRouteIfActive(routes) {
  let tmp;
  if (routes != null) {
    let index;
    routes = routes.routes;
    if (routes != null) {
      index = routes.index;
    }
    tmp = routes[index];
  }
  let tmp3;
  if (null != tmp) {
    if ("main" === tmp.name) {
      tmp3 = tmp;
    }
  }
  let state;
  if (tmp3 != null) {
    state = tmp3.state;
  }
  if (null != state) {
    const first = tmp3.state.routes[0];
    let tmp6;
    if (null != first) {
      if ("tabs" === first.name) {
        tmp6 = first;
      }
    }
    let state1;
    if (tmp6 != null) {
      state1 = tmp6.state;
    }
    if (null != state1) {
      let tmp9;
      if (null != tmp6.state.routes[tmp6.state.index]) {
        if ("icymi" === tmp6.state.routes[tmp6.state.index].name) {
          tmp9 = tmp8;
        }
      }
      return tmp9;
    }
  }
}
export function setHomeDrawerState(drawerOpen) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    let currentRoute;
    if (rootNavigationRef != null) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
    let tmp4 = null != currentRoute;
    if (tmp4) {
      let tmp5;
      if (null != currentRoute) {
        if ("guilds" === currentRoute.name) {
          tmp5 = currentRoute;
        }
      }
      tmp4 = null != tmp5;
    }
    if (tmp4) {
      const dispatch = rootNavigationRef.dispatch;
      const CommonActions = Link.CommonActions;
      const obj2 = { drawerOpen };
      dispatch(CommonActions.setParams(obj2));
    }
  }
}
