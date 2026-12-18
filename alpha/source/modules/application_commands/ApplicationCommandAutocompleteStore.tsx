// Module ID: 8404
// Function ID: 8405
// Name: ApplicationCommandAutocompleteStore
// Dependencies: [8405, 1071, 1382, 2125, 5715, 504, 572, 2]

// Module 8404 (ApplicationCommandAutocompleteStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import Server from "Server" /* 2125 */;
import AppAnalyticsUtils from "AppAnalyticsUtils" /* 5715 */;
import ApplicationCommandStore from "ApplicationCommandStore" /* 8405 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let set;

function getOrCreateChannelState(id) {
  let map3;
  let map4;
  let map5;
  if (!map1.has(id)) {
    set = map1.set;
    const activeCommand = ApplicationCommandStore.getActiveCommand(id);
    id = undefined;
    const obj2 = ApplicationCommandStore;
    if (activeCommand != null) {
      id = activeCommand.id;
    }
    const _Map = Map;
    const self = this;
    const self2 = this;
    const obj3 = { commandId: id, optionName: obj2.getActiveOptionName(id), optionNameToAutocompleteQueries: map, optionNameToLastResults: map1, optionNameToNonce: map2, optionNameToLastQuery: map3, optionNameToContextKey: map4, optionNameToFailedQuery: map5, lastErrored: false, lastResponseNonce: "unicodeVersion" };
    const _Map2 = Map;
    const self3 = this;
    const self4 = this;
    map = new Map();
    map1 = new Map();
    const _Map3 = Map;
    const self5 = this;
    const self6 = this;
    const _Map4 = Map;
    const self7 = this;
    const self8 = this;
    map2 = new Map();
    const _Map5 = Map;
    const self9 = this;
    const self10 = this;
    map3 = new Map();
    const _Map6 = Map;
    const self11 = this;
    const self12 = this;
    map4 = new Map();
    map5 = new Map();
    const result = set(id, obj3);
  }
  return map1.get(id);
}
function handleInit() {
  map.clear();
  map1.clear();
  return true;
}
function handleSetActiveCommand(arg0) {
  let channelId;
  let command;
  let id;
  ({ channelId, command } = arg0);
  if (command != null) {
    id = command.id;
  }
  const activeOptionName = ApplicationCommandStore.getActiveOptionName(channelId);
  const value = map1.get(channelId);
  let tmp3 = null != value;
  if (tmp3) {
    tmp3 = id !== value.commandId || activeOptionName !== value.optionName;
  }
  if (tmp3) {
    const tmp5 = null != id && id !== value.commandId;
    if (tmp5) {
      const optionNameToLastResults = value.optionNameToLastResults;
      optionNameToLastResults.clear();
      const optionNameToNonce = value.optionNameToNonce;
      optionNameToNonce.clear();
      const optionNameToLastQuery = value.optionNameToLastQuery;
      optionNameToLastQuery.clear();
      const optionNameToContextKey = value.optionNameToContextKey;
      optionNameToContextKey.clear();
      const optionNameToFailedQuery = value.optionNameToFailedQuery;
      optionNameToFailedQuery.clear();
      const optionNameToAutocompleteQueries = value.optionNameToAutocompleteQueries;
      optionNameToAutocompleteQueries.clear();
    }
    value.lastErrored = false;
    value.commandId = id;
    value.optionName = activeOptionName;
  }
}
const AnalyticEvents = Constants.AnalyticEvents;
let map = new Map();
let map1 = new Map();
let map2 = new Map();
let closure_8 = PlatformUtils.isDesktop();
const Store = get_initializedDefault.Store;
class ApplicationCommandAutocompleteStore extends Store {
  initialize() {
    this.waitFor(ApplicationCommandStore);
  }
  getLastErrored(id) {
    return getOrCreateChannelState(id).lastErrored;
  }
  getAutocompleteFailed(id, name, query) {
    const optionNameToFailedQuery = getOrCreateChannelState(id).optionNameToFailedQuery;
    return optionNameToFailedQuery.get(name) === query;
  }
  getAutocompleteChoices(id, name, query) {
    const optionNameToAutocompleteQueries = getOrCreateChannelState(id).optionNameToAutocompleteQueries;
    const value = optionNameToAutocompleteQueries.get(name);
    let value2;
    if (value != null) {
      value2 = value.get(query);
    }
    return value2;
  }
  getAutocompleteLastChoices(id, name) {
    const optionNameToLastResults = getOrCreateChannelState(id).optionNameToLastResults;
    return optionNameToLastResults.get(name);
  }
  getLastResponseNonce(id) {
    return getOrCreateChannelState(id).lastResponseNonce;
  }
}
const prototype = ApplicationCommandAutocompleteStore.prototype;
ApplicationCommandAutocompleteStore.displayName = "ApplicationCommandAutocompleteStore";
let obj = {
  CONNECTION_OPEN: handleInit,
  LOGOUT: handleInit,
  CHANNEL_SELECT: handleInit,
  APPLICATION_COMMAND_AUTOCOMPLETE_REQUEST: function handleApplicationCommandAutocompleteRequest(arg0) {
    let channelId;
    let contextKey;
    let name;
    let nonce;
    let query;
    ({ nonce, channelId, query, name, contextKey } = arg0);
    const tmp = getOrCreateChannelState(channelId);
    const optionNameToContextKey = tmp.optionNameToContextKey;
    if (optionNameToContextKey.get(name) !== contextKey) {
      const optionNameToContextKey2 = tmp.optionNameToContextKey;
      const result = optionNameToContextKey2.set(name, contextKey);
      const optionNameToAutocompleteQueries = tmp.optionNameToAutocompleteQueries;
      optionNameToAutocompleteQueries.delete(name);
      const optionNameToLastResults = tmp.optionNameToLastResults;
      optionNameToLastResults.delete(name);
      const optionNameToLastQuery = tmp.optionNameToLastQuery;
      optionNameToLastQuery.delete(name);
    }
    const optionNameToLastQuery2 = tmp.optionNameToLastQuery;
    if (optionNameToLastQuery2.get(name) === query) {
      return false;
    } else {
      const optionNameToLastQuery3 = tmp.optionNameToLastQuery;
      const result1 = optionNameToLastQuery3.set(name, query);
      const optionNameToAutocompleteQueries2 = tmp.optionNameToAutocompleteQueries;
      const value = optionNameToAutocompleteQueries2.get(name);
      let value3;
      if (value != null) {
        value3 = value.get(query);
      }
      if (null != value3) {
        tmp.lastErrored = false;
        const optionNameToLastResults2 = tmp.optionNameToLastResults;
        const result2 = optionNameToLastResults2.set(name, value3);
        return true;
      } else {
        const optionNameToNonce2 = tmp.optionNameToNonce;
        const value4 = optionNameToNonce2.get(name);
        if (null != value4) {
          map.delete(value4);
        }
        const obj = { channelId, query, name };
        const result3 = map.set(nonce, obj);
        const _Date = Date;
        const self = this;
        const self2 = this;
        set = map2.set;
        const date = new Date();
        const result4 = set(nonce, date);
        const optionNameToNonce = tmp.optionNameToNonce;
        const result5 = optionNameToNonce.set(name, nonce);
        const optionNameToFailedQuery = tmp.optionNameToFailedQuery;
        optionNameToFailedQuery.delete(name);
        let flag;
        if (tmp.lastErrored) {
          tmp.lastErrored = false;
          flag = true;
        }
        return flag;
      }
    }
  },
  APPLICATION_COMMAND_AUTOCOMPLETE_RESPONSE: function handleApplicationCommandAutocompleteResponse(arg0) {
    let choices;
    let nonce;
    ({ choices, nonce } = arg0);
    let closure_0;
    let obj = map;
    const value = map.get(nonce);
    if (null == value) {
      return false;
    } else {
      obj.delete(nonce);
      const tmp24 = getOrCreateChannelState(value.channelId);
      const optionNameToAutocompleteQueries3 = tmp24.optionNameToAutocompleteQueries;
      if (null == optionNameToAutocompleteQueries3.get(value.name)) {
        const optionNameToAutocompleteQueries = tmp24.optionNameToAutocompleteQueries;
        const _Map = Map;
        const self = this;
        const self2 = this;
        const name = value.name;
        set = optionNameToAutocompleteQueries.set;
        map = new Map();
        const result = set(name, map);
      }
      let tmp6 = closure_8;
      if (tmp6) {
        const activeOption = ApplicationCommandStore.getActiveOption(value.channelId);
        let type;
        if (activeOption != null) {
          type = activeOption.type;
        }
        tmp6 = type === Server.ApplicationCommandOptionType.INTEGER;
      }
      closure_0 = tmp6;
      let mapped;
      if (choices != null) {
        mapped = choices.map((item) => {
          let NumberResult;
          let name;
          let name_localized;
          let value;
          ({ value, name_localized, name } = item);
          if (name_localized == null) {
            name_localized = name;
          }
          const obj = { displayName: name_localized, name, value: NumberResult };
          NumberResult = value;
          if (closure_0) {
            const _Number = Number;
            NumberResult = Number(value);
          }
          return obj;
        });
      }
      if (mapped == null) {
        mapped = [];
      }
      const value3 = map2.get(nonce);
      let num = 0;
      const obj2 = map2;
      if (null != value3) {
        const _Date = Date;
        const self3 = this;
        const self4 = this;
        const date = new Date();
        const time = date.getTime();
        num = time - value3.getTime();
      }
      const obj3 = { duration_ms: num, error: false, num_options: mapped.length };
      const obj5 = AppAnalyticsUtils;
      obj5.trackWithMetadata(AnalyticEvents.APPLICATION_COMMAND_OPTION_STRING_AUTOCOMPLETE_PERFORMANCE, obj3);
      obj2.delete(nonce);
      const optionNameToAutocompleteQueries2 = tmp24.optionNameToAutocompleteQueries;
      const value4 = optionNameToAutocompleteQueries2.get(value.name);
      if (value4 != null) {
        const result1 = value4.set(value.query, mapped);
      }
      const optionNameToLastQuery = tmp24.optionNameToLastQuery;
      if (optionNameToLastQuery.get(value.name) === value.query) {
        tmp24.lastErrored = false;
        const optionNameToLastResults = tmp24.optionNameToLastResults;
        const result2 = optionNameToLastResults.set(value.name, mapped);
      }
      tmp24.lastResponseNonce = nonce;
      return true;
    }
  },
  INTERACTION_FAILURE: function handleInteractionFailure(nonce) {
    nonce = nonce.nonce;
    if (null == nonce) {
      return false;
    } else {
      const value = map.get(nonce);
      const obj4 = map;
      if (null == value) {
        return false;
      } else {
        obj4.delete(nonce);
        const value2 = map2.get(nonce);
        let num = 0;
        const obj5 = map2;
        if (null != value2) {
          const _Date = Date;
          const self = this;
          const self2 = this;
          const date = new Date();
          const time = date.getTime();
          num = time - value2.getTime();
        }
        const obj = { duration_ms: num, error: true };
        const obj2 = AppAnalyticsUtils;
        obj2.trackWithMetadata(AnalyticEvents.APPLICATION_COMMAND_OPTION_STRING_AUTOCOMPLETE_PERFORMANCE, obj);
        obj5.delete(nonce);
        const tmp10 = getOrCreateChannelState(value.channelId);
        tmp10.lastErrored = true;
        const optionNameToNonce = tmp10.optionNameToNonce;
        if (optionNameToNonce.get(value.name) === nonce) {
          const optionNameToFailedQuery = tmp10.optionNameToFailedQuery;
          const result = optionNameToFailedQuery.set(value.name, value.query);
        }
        return true;
      }
    }
  },
  APPLICATION_COMMAND_SET_ACTIVE_COMMAND: handleSetActiveCommand,
  APP_LAUNCHER_SET_ACTIVE_COMMAND: handleSetActiveCommand,
  APPLICATION_COMMAND_UPDATE_CHANNEL_STATE: function handleUpdateChannelState(arg0) {
    let channelId;
    let command;
    let id;
    ({ channelId, command } = arg0);
    if (command != null) {
      id = command.id;
    }
    const activeOptionName = ApplicationCommandStore.getActiveOptionName(channelId);
    const value = map1.get(channelId);
    let tmp3 = null != value;
    if (tmp3) {
      tmp3 = id !== value.commandId || activeOptionName !== value.optionName;
    }
    if (tmp3) {
      const tmp5 = null != id && id !== value.commandId;
      if (tmp5) {
        const optionNameToLastResults = value.optionNameToLastResults;
        optionNameToLastResults.clear();
        const optionNameToNonce = value.optionNameToNonce;
        optionNameToNonce.clear();
        const optionNameToLastQuery = value.optionNameToLastQuery;
        optionNameToLastQuery.clear();
        const optionNameToContextKey = value.optionNameToContextKey;
        optionNameToContextKey.clear();
        const optionNameToFailedQuery = value.optionNameToFailedQuery;
        optionNameToFailedQuery.clear();
        const optionNameToAutocompleteQueries = value.optionNameToAutocompleteQueries;
        optionNameToAutocompleteQueries.clear();
      }
      value.lastErrored = false;
      value.commandId = id;
      value.optionName = activeOptionName;
    }
  }
};
const applicationCommandAutocompleteStore = new ApplicationCommandAutocompleteStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/application_commands/ApplicationCommandAutocompleteStore.tsx");

export default applicationCommandAutocompleteStore;
