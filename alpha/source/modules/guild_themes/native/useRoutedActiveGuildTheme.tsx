// Module ID: 5361
// Function ID: 5362
// Name: useRoutedActiveGuildTheme
// Dependencies: [32, 19, 1071, 5362, 5363, 13710, 15225, 2]
// Exports: default

// Module 5361 (useRoutedActiveGuildTheme)
import Constants from "Constants" /* 1071 */;
import RootNavigationRef from "RootNavigationRef" /* 5363 */;
import reactDefault from "react" /* 13710 */;
import GuildThemeResolver from "GuildThemeResolver" /* 15225 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let tmp;
const NavigationRouteUtils = tmp(5362);
function getGuildIdFromNavigationState(routes) {
  if (null != routes) {
    routes = routes.routes;
    if (null != routes) {
      let guildId;
      if (routes[routes.index] != null) {
        const params = tmp.params;
        if (params != null) {
          guildId = params.guildId;
        }
      }
      if (null == guildId) {
        let state;
        const tmp3 = getGuildIdFromNavigationState;
        if (routes[routes.index] != null) {
          state = tmp.state;
        }
        guildId = tmp3(state);
      }
      return guildId;
    }
  }
}
function getActiveGuildThemeGuildIdSnapshot() {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const rootState = rootNavigationRef.getRootState();
      let tmp4;
      if (null != rootState) {
        const routes = rootState.routes;
        if (null != routes) {
          let guildId;
          if (routes[rootState.index] != null) {
            const params = tmp5.params;
            if (params != null) {
              guildId = params.guildId;
            }
          }
          if (null == guildId) {
            let state;
            if (routes[rootState.index] != null) {
              state = tmp5.state;
            }
            let tmp8;
            if (null != state) {
              const routes2 = state.routes;
              if (null != routes2) {
                let guildId1;
                if (routes2[state.index] != null) {
                  const params2 = tmp9.params;
                  if (params2 != null) {
                    guildId1 = params2.guildId;
                  }
                }
                if (null == guildId1) {
                  let state1;
                  const tmp11 = getGuildIdFromNavigationState;
                  if (routes2[state.index] != null) {
                    state1 = tmp9.state;
                  }
                  guildId1 = tmp11(state1);
                }
                tmp8 = guildId1;
              }
            }
            guildId = tmp8;
          }
          tmp4 = guildId;
        }
      }
      if (null == tmp4) {
        let found;
        if (rootState != null) {
          const routes1 = rootState.routes;
          if (routes1 != null) {
            const mapped = routes1.map(NavigationRouteUtils.coerceMainRoute);
            found = mapped.find((item) => null != item);
          }
        }
        let state2;
        if (found != null) {
          state2 = found.state;
        }
        let tmp15;
        if (null != state2) {
          const routes3 = state2.routes;
          if (null != routes3) {
            let guildId2;
            if (routes3[state2.index] != null) {
              const params3 = tmp16.params;
              if (params3 != null) {
                guildId2 = params3.guildId;
              }
            }
            if (null == guildId2) {
              let state3;
              if (routes3[state2.index] != null) {
                state3 = tmp16.state;
              }
              let tmp19;
              if (null != state3) {
                const routes4 = state3.routes;
                if (null != routes4) {
                  let guildId3;
                  if (routes4[state3.index] != null) {
                    const params4 = tmp20.params;
                    if (params4 != null) {
                      guildId3 = params4.guildId;
                    }
                  }
                  if (null == guildId3) {
                    let state4;
                    const tmp22 = getGuildIdFromNavigationState;
                    if (routes4[state3.index] != null) {
                      state4 = tmp20.state;
                    }
                    guildId3 = tmp22(state4);
                  }
                  tmp19 = guildId3;
                }
              }
              guildId2 = tmp19;
            }
            tmp15 = guildId2;
          }
        }
        tmp4 = tmp15;
      }
      let tmp24 = null;
      if (null != tmp4) {
        tmp24 = null;
        if (tmp4 !== ME) {
          tmp24 = tmp4;
        }
      }
      return tmp24;
    }
  }
  return null;
}
const ME = Constants.ME;
const result = size.fileFinishedImporting("modules/guild_themes/native/useRoutedActiveGuildTheme.tsx");

export default function useRoutedActiveGuildTheme() {
  let tmp4;
  const context = react.useContext(reactDefault);
  [tmp4, require] = _slicedToArray(react.useState(getActiveGuildThemeGuildIdSnapshot), 2);
  const tmp3 = _slicedToArray(react.useState(getActiveGuildThemeGuildIdSnapshot), 2);
  const effect = react.useEffect(() => {
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      function handleStateChange() {
        closure_1_0(getActiveGuildThemeGuildIdSnapshot());
      }
      require(getActiveGuildThemeGuildIdSnapshot());
      return rootNavigationRef.addListener("state", handleStateChange);
    }
  }, []);
  if (undefined !== context) {
    let tmp7 = null;
    if (context !== ME) {
      tmp7 = context;
    }
    tmp4 = tmp7;
  }
  let obj = GuildThemeResolver;
  return obj.useActiveGuildThemeForGuildId(tmp4);
};
