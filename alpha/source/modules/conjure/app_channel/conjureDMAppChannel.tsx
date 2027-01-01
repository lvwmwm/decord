// Module ID: 7908
// Function ID: 7909
// Name: conjureDMAppChannel
// Dependencies: [19, 2174, 5262, 1392, 1071, 504, 5791, 7836, 7909, 2]
// Exports: closeDMAppChannel, getDMAppChannelViewId, hasDMAppChannelCapability, isDMAppChannel, isDMAppChannelOpen, isDMAppChannelOpenedFromPin, openDMAppChannel, setDMAppChannelViewId, useDMAppChannelApplicationId, useDMAppChannelViewId, useIsDMAppChannelOpen

// Module 7908 (conjureDMAppChannel)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5791 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import GuildStore from "GuildStore" /* 5262 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportDefault;
let metroRequire;
function notifyDMAppViewListeners() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribeDMAppView(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
({ ApplicationFlags: metroRequire, ChannelTypes: metroImportDefault } = Constants);
const DMAppChannel = "DMAppChannel";
const map = new Map();
let set = new Set();
let result = size.fileFinishedImporting("modules/conjure/app_channel/conjureDMAppChannel.tsx");

export function openDMAppChannel(channelId, fromPinned) {
  fromPinned = undefined;
  if (fromPinned != null) {
    fromPinned = fromPinned.fromPinned;
  }
  let viewId;
  if (fromPinned != null) {
    viewId = fromPinned.viewId;
  }
  const value = map.get(channelId);
  const tmp4 = map;
  const tmp6 = null != value && value.fromPinned === (true === fromPinned) && value.viewId === viewId;
  if (!tmp6) {
    let tmp7 = null;
    const obj = { fromPinned: true === fromPinned };
    set = tmp4.set;
    if (null != viewId) {
      tmp7 = { viewId };
      const obj2 = { viewId };
    }
    const merged = Object.assign(tmp7);
    const result = set(channelId, obj);
    notifyDMAppViewListeners();
  }
}
export function setDMAppChannelViewId(id, id1) {
  const value = map.get(id);
  const tmp = map;
  const tmp3 = null != value && value.viewId !== id1;
  if (tmp3) {
    let obj3;
    const obj = {};
    set = tmp.set;
    const merged = Object.assign(value);
    if (null != id1) {
      obj3 = { viewId: id1 };
      const obj2 = { viewId: id1 };
    } else {
      obj3 = { viewId: "diversity" };
    }
    const merged1 = Object.assign(obj3);
    const result = set(id, obj);
    notifyDMAppViewListeners();
  }
}
export function closeDMAppChannel(id) {
  const obj = map;
  if (map.has(id)) {
    obj.delete(id);
    notifyDMAppViewListeners();
  }
}
export function isDMAppChannelOpen(arg0) {
  const hasItem = null != arg0 && map.has(arg0);
  return hasItem;
}
export function isDMAppChannelOpenedFromPin(id) {
  let tmp = null != id;
  if (tmp) {
    const value = map.get(id);
    let fromPinned;
    if (value != null) {
      fromPinned = value.fromPinned;
    }
    tmp = true === fromPinned;
  }
  return tmp;
}
export function getDMAppChannelViewId(arg0) {
  let tmp;
  if (null != arg0) {
    const value = map.get(arg0);
    let viewId;
    if (value != null) {
      viewId = value.viewId;
    }
    tmp = viewId;
  }
  return tmp;
}
export function useIsDMAppChannelOpen(id) {
  let closure_0 = id;
  return react.useSyncExternalStore(subscribeDMAppView, () => {
    const hasItem = null != id && map.has(tmp);
    return hasItem;
  }, () => false);
}
export function useDMAppChannelViewId(arg0) {
  let closure_0 = arg0;
  return react.useSyncExternalStore(subscribeDMAppView, () => {
    let tmp2;
    if (null != closure_0) {
      const value = map.get(tmp);
      let viewId;
      if (value != null) {
        viewId = value.viewId;
      }
      tmp2 = viewId;
    }
    return tmp2;
  }, () => {

  });
}
export function useDMAppChannelApplicationId(stateFromStores) {
  _require = stateFromStores;
  const obj = require("get initialized");
  const items = [UserStore];
  const items1 = [stateFromStores];
  stateFromStores = obj.useStateFromStores(items, () => {
    let type;
    if (stateFromStores != null) {
      type = obj.type;
    }
    if (type === metroImportDefault.DM) {
      if (!stateFromStores.isSystemDM()) {
        const user = UserStore.getUser(obj.getRecipientId());
        let bot;
        if (user != null) {
          bot = user.bot;
        }
        let id = null;
        if (true === bot) {
          id = user.id;
        }
        return id;
      }
    }
    return null;
  }, items1);
  const obj2 = require("ConjureGuildExperiment");
  const obj3 = { autoTrackExposure: null != stateFromStores };
  const hasConjureGuild = obj2.useHasConjureGuild(DMAppChannel, obj3);
  let tmp6 = null;
  const useApplication = require("ApplicationActionCreators").useApplication;
  require("ApplicationActionCreators");
  const tmp = _require;
  if (hasConjureGuild) {
    tmp6 = stateFromStores;
  }
  const data = useApplication(tmp6).data;
  let id = null;
  if (null != data) {
    id = null;
    const tmpResult = tmp(7909);
    if (tmpResult.hasApplicationFlag(data, constants.DM_OPENS_ACTIVITY)) {
      id = data.id;
    }
  }
  return id;
}
export function hasDMAppChannelCapability(type) {
  if (type.type === metroImportDefault.DM) {
    if (!type.isSystemDM()) {
      const user = UserStore.getUser(type.getRecipientId());
      let bot;
      if (user != null) {
        bot = user.bot;
      }
      if (true === bot) {
        const _Object = Object;
        const obj2 = ConjureGuildExperiment;
        const tmp8 = require;
        if (obj2.hasConjureGuild(Object.values(GuildStore.getGuilds()), DMAppChannel)) {
          const getApplication = ApplicationStore.getApplication;
          let id = ApplicationStore.getAppIdForBotUserId(user.id);
          if (id == null) {
            id = user.id;
          }
          const application = getApplication(id);
          const tmp8Result = tmp8(7909);
          return tmp8Result.hasApplicationFlag(application, metroRequire.DM_OPENS_ACTIVITY);
        }
      }
      return false;
    }
  }
  return false;
}
export function isDMAppChannel(channel) {
  const id = channel.id;
  let hasItem = null != id && map.has(id);
  if (hasItem) {
    let flag = false;
    if (channel.type === metroImportDefault.DM) {
      flag = false;
      if (!channel.isSystemDM()) {
        const user = UserStore.getUser(channel.getRecipientId());
        let bot;
        if (user != null) {
          bot = user.bot;
        }
        flag = false;
        if (true === bot) {
          const _Object = Object;
          flag = false;
          const obj2 = ConjureGuildExperiment;
          const tmp10 = require;
          if (obj2.hasConjureGuild(Object.values(GuildStore.getGuilds()), DMAppChannel)) {
            const getApplication = ApplicationStore.getApplication;
            let id2 = ApplicationStore.getAppIdForBotUserId(user.id);
            if (id2 == null) {
              id2 = user.id;
            }
            const application = getApplication(id2);
            const tmp10Result = tmp10(7909);
            flag = tmp10Result.hasApplicationFlag(application, metroRequire.DM_OPENS_ACTIVITY);
          }
        }
      }
    }
    hasItem = flag;
  }
  return hasItem;
}
