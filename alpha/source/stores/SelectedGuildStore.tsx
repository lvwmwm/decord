// Module ID: 5347
// Function ID: 5348
// Name: SelectedGuildStore
// Dependencies: [5348, 502, 5351, 5179, 1071, 5187, 1100, 504, 5352, 5365, 572, 2]

// Module 5347 (SelectedGuildStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import router_utils from "router_utils" /* 1100 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5187 */;
import matchPathCompat from "matchPathCompat" /* 5352 */;
import UserGuildJoinRequestStore from "UserGuildJoinRequestStore" /* 5348 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import DefaultRouteStore from "DefaultRouteStore" /* 5351 */;
import GuildStore from "GuildStore" /* 5179 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function handleConnectionOpen() {
  let isPseudoGuildViewIdResult = null == selectedGuildId;
  if (!isPseudoGuildViewIdResult) {
    isPseudoGuildViewIdResult = selectedGuildId === metroImportDefault || tmp2 === React4;
    const tmp4 = selectedGuildId === metroImportDefault || tmp2 === React4;
  }
  if (!isPseudoGuildViewIdResult) {
    const obj = PseudoGuildLookup;
    isPseudoGuildViewIdResult = obj.isPseudoGuildViewId(selectedGuildId);
  }
  if (!isPseudoGuildViewIdResult) {
    isPseudoGuildViewIdResult = null != GuildStore.getGuild(selectedGuildId);
  }
  if (!isPseudoGuildViewIdResult) {
    isPseudoGuildViewIdResult = null != UserGuildJoinRequestStore.getRequest(selectedGuildId);
  }
  if (!isPseudoGuildViewIdResult) {
    selectedGuildId = null;
  }
  let isPseudoGuildViewIdResult1 = null == lastSelectedGuildId;
  if (!isPseudoGuildViewIdResult1) {
    isPseudoGuildViewIdResult1 = lastSelectedGuildId === metroImportDefault || tmp14 === React4;
    const tmp16 = lastSelectedGuildId === metroImportDefault || tmp14 === React4;
  }
  if (!isPseudoGuildViewIdResult1) {
    const obj2 = PseudoGuildLookup;
    isPseudoGuildViewIdResult1 = obj2.isPseudoGuildViewId(lastSelectedGuildId);
  }
  if (!isPseudoGuildViewIdResult1) {
    isPseudoGuildViewIdResult1 = null != GuildStore.getGuild(lastSelectedGuildId);
  }
  if (!isPseudoGuildViewIdResult1) {
    isPseudoGuildViewIdResult1 = null != UserGuildJoinRequestStore.getRequest(lastSelectedGuildId);
  }
  if (!isPseudoGuildViewIdResult1) {
    lastSelectedGuildId = null;
  }
  if (null != selectedGuildId) {
    const _Date = Date;
    prop[tmp25] = Date.now();
  }
}
({ ME: metroRequire, MOBILE_GUILD_UPSELL_LIST: metroImportDefault, Routes: metroImportAll, WATERWHEELS: c9 } = Constants);
let selectedGuildId = null;
let lastSelectedGuildId = null;
let prop = {};
const PersistedStore = get_initializedDefault.PersistedStore;
class SelectedGuildStore extends PersistedStore {
  initialize(selectedGuildTimestampMillis) {
    let CHANNEL;
    let RouteParam;
    this.mustEmitChanges((type) => "CONNECTION_OPEN" !== type.type);
    this.waitFor(AuthenticationStore, DefaultRouteStore, GuildStore, UserGuildJoinRequestStore);
    prop = undefined;
    const tmp2 = DefaultRouteStore;
    if (selectedGuildTimestampMillis != null) {
      prop = selectedGuildTimestampMillis.selectedGuildTimestampMillis;
    }
    if (prop == null) {
      prop = {};
    }
    selectedGuildId = undefined;
    if (selectedGuildTimestampMillis != null) {
      selectedGuildId = selectedGuildTimestampMillis.selectedGuildId;
    }
    if (selectedGuildId == null) {
      selectedGuildId = null;
    }
    lastSelectedGuildId = undefined;
    if (selectedGuildTimestampMillis != null) {
      lastSelectedGuildId = selectedGuildTimestampMillis.lastSelectedGuildId;
    }
    if (lastSelectedGuildId == null) {
      lastSelectedGuildId = null;
    }
    const obj2 = PseudoGuildLookup;
    const reservedPseudoGuild = obj2.getReservedPseudoGuild(lastSelectedGuildId);
    let remembersSelection;
    if (reservedPseudoGuild != null) {
      remembersSelection = reservedPseudoGuild.navigation.remembersSelection;
    }
    if (false === remembersSelection) {
      lastSelectedGuildId = null;
    }
    const lastNonVoiceRoute = tmp2.lastNonVoiceRoute;
    const obj = { path: CHANNEL(RouteParam.guildId()) };
    const matchPath = matchPathCompat.matchPath;
    CHANNEL = metroImportAll.CHANNEL;
    matchPathCompat;
    RouteParam = tmp6(5365).RouteParam;
    const matchPathResult = matchPath(lastNonVoiceRoute, obj);
    let guildId;
    if (matchPathResult != null) {
      const params = matchPathResult.params;
      if (params != null) {
        guildId = params.guildId;
      }
    }
    let tmp13 = null;
    if (guildId !== metroRequire) {
      if (guildId == null) {
        guildId = null;
      }
      tmp13 = guildId;
    }
    const tmp14 = null != tmp13 && tmp13 !== selectedGuildId;
    if (tmp14) {
      selectedGuildId = tmp13;
    }
  }
  getState() {
    return { selectedGuildTimestampMillis: prop, selectedGuildId, lastSelectedGuildId };
  }
  getGuildId() {
    return selectedGuildId;
  }
  getLastSelectedGuildId() {
    return lastSelectedGuildId;
  }
  getLastSelectedTimestamp(arg0) {
    let num = -1;
    if (selectedGuildId !== arg0) {
      num = prop[arg0];
    }
    return num;
  }
}
const prototype = SelectedGuildStore.prototype;
SelectedGuildStore.displayName = "SelectedGuildStore";
SelectedGuildStore.persistKey = "SelectedGuildStore";
let obj = {
  CONNECTION_OPEN: handleConnectionOpen,
  OVERLAY_INITIALIZE: function handleOverlayInitialize(selectedGuildId) {
    selectedGuildId = selectedGuildId.selectedGuildId;
    lastSelectedGuildId = undefined;
    handleConnectionOpen();
  },
  CHANNEL_SELECT: function handleChannelSelect(guildId) {
    guildId = guildId.guildId;
    if (selectedGuildId === guildId) {
      return false;
    } else {
      if (null != selectedGuildId) {
        const _Date = Date;
        prop[selectedGuildId] = Date.now();
      }
      if (null != guildId) {
        const _Date2 = Date;
        prop[guildId] = Date.now();
      }
      let tmp6 = null != guildId;
      if (tmp6) {
        const obj = PseudoGuildLookup;
        const reservedPseudoGuild = obj.getReservedPseudoGuild(guildId);
        let remembersSelection;
        if (reservedPseudoGuild != null) {
          remembersSelection = reservedPseudoGuild.navigation.remembersSelection;
        }
        tmp6 = false !== remembersSelection;
      }
      if (tmp6) {
        lastSelectedGuildId = guildId;
      }
      selectedGuildId = guildId;
    }
  },
  GUILD_MEMBER_REMOVE: function handleGuildMemberRemove(guildId) {
    guildId = guildId.guildId;
    let tmp = guildId.user.id === AuthenticationStore.getId();
    if (tmp) {
      delete prop[guildId];
      let flag = false;
      if (lastSelectedGuildId === guildId) {
        lastSelectedGuildId = null;
        flag = true;
      }
      if (selectedGuildId === guildId) {
        const tmp5 = (function pickFallbackGuildId(guildId) {
          let closure_0 = guildId;
          if (null != lastSelectedGuildId) {
            if (null != GuildStore.getGuild(lastSelectedGuildId)) {
              return lastSelectedGuildId;
            }
          }
          let tmp3 = null;
          let num = 0;
          const keys = Object.keys(prop);
          for (const item10022 of keys) {
            let tmp5 = item10022;
            if (item10022 !== guildId) {
              let tmp8 = prop[tmp5];
              let tmp11 = tmp8 > num;
              if (tmp11) {
                tmp11 = null != GuildStore.getGuild(tmp5);
              }
              if (tmp11) {
                tmp3 = item10022;
                num = tmp8;
              }
            }
            continue;
          }
          if (null != tmp3) {
            return tmp3;
          } else {
            const guildsArray = GuildStore.getGuildsArray();
            const found = guildsArray.find((id) => id.id !== closure_0);
            let id;
            if (found != null) {
              id = found.id;
            }
            if (id == null) {
              id = null;
            }
            return id;
          }
        })(guildId);
        if (null != tmp5) {
          selectedGuildId = tmp5;
          const obj2 = router_utils;
          obj2.replaceWith(metroImportAll.CHANNEL(tmp5));
          flag = true;
        } else {
          selectedGuildId = null;
          const obj = router_utils;
          obj.replaceWith(metroImportAll.ME);
          flag = true;
        }
      }
      tmp = flag;
    }
    return tmp;
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    let id = guild.id;
    let tmp = true !== guild.unavailable;
    if (tmp) {
      delete prop[id];
      let flag = false;
      if (lastSelectedGuildId === id) {
        let tmp3 = null;
        lastSelectedGuildId = null;
        flag = true;
      }
      if (selectedGuildId === id) {
        let num = 0;
        let tmp5 = (function pickFallbackGuildId(guildId) {
          let closure_0 = guildId;
          if (null != lastSelectedGuildId) {
            if (null != GuildStore.getGuild(lastSelectedGuildId)) {
              return lastSelectedGuildId;
            }
          }
          let tmp3 = null;
          let num = 0;
          const keys = Object.keys(prop);
          for (const item10022 of keys) {
            let tmp5 = item10022;
            if (item10022 !== guildId) {
              let tmp8 = prop[tmp5];
              let tmp11 = tmp8 > num;
              if (tmp11) {
                tmp11 = null != GuildStore.getGuild(tmp5);
              }
              if (tmp11) {
                tmp3 = item10022;
                num = tmp8;
              }
            }
            continue;
          }
          if (null != tmp3) {
            return tmp3;
          } else {
            const guildsArray = GuildStore.getGuildsArray();
            const found = guildsArray.find((id) => id.id !== closure_0);
            let id;
            if (found != null) {
              id = found.id;
            }
            if (id == null) {
              id = null;
            }
            return id;
          }
        })(id);
        let tmp6 = null;
        if (null != tmp5) {
          selectedGuildId = tmp5;
          let tmp11 = require;
          let tmp12 = dependencyMap;
          let tmp13 = metroImportAll;
          const obj2 = router_utils;
          obj2.replaceWith(metroImportAll.CHANNEL(tmp5));
          flag = true;
        } else {
          selectedGuildId = null;
          let tmp7 = require;
          let tmp8 = dependencyMap;
          let tmp9 = metroImportAll;
          const obj = router_utils;
          obj.replaceWith(metroImportAll.ME);
          flag = true;
        }
      }
      tmp = flag;
    }
    return tmp;
  },
  LOGOUT: function handleLogout() {
    selectedGuildId = null;
    lastSelectedGuildId = null;
  }
};
const selectedGuildStore = new SelectedGuildStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("stores/SelectedGuildStore.tsx");

export default selectedGuildStore;
export const SELECTED_GUILD_TIMESTAMP_NOW = -1;
