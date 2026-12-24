// Module ID: 12017
// Function ID: 12018
// Name: GameOrganizationApplicationConfigStore
// Dependencies: [12014, 504, 572, 2]

// Module 12017 (GameOrganizationApplicationConfigStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import size from "module_2" /* 2 */;

function storeConfig(id, application_config) {
  const value = _Map1.get(id);
  let displayNoun;
  if (value != null) {
    displayNoun = value.displayNoun;
  }
  let flag = displayNoun !== application_config.display_noun;
  if (!flag) {
    let characterMode;
    if (value != null) {
      characterMode = value.characterMode;
    }
    flag = characterMode !== application_config.character_mode;
  }
  if (flag) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map(_Map1);
    _Map1 = map;
    const obj = { displayNoun: null, characterMode: null };
    ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = application_config);
    const result = map.set(id, obj);
    flag = true;
  }
  return flag;
}
function handleOrganizationUpdate(applicationConfig) {
  applicationConfig = applicationConfig.applicationConfig;
  const applicationId = applicationConfig.gameOrganization.applicationId;
  const value = _Map1.get(applicationId);
  let displayNoun;
  if (value != null) {
    displayNoun = value.displayNoun;
  }
  let flag = displayNoun !== applicationConfig.display_noun;
  if (!flag) {
    let characterMode;
    if (value != null) {
      characterMode = value.characterMode;
    }
    flag = characterMode !== applicationConfig.character_mode;
  }
  if (flag) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map(_Map1);
    _Map1 = map;
    const obj = { displayNoun: null, characterMode: null };
    ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = applicationConfig);
    const result = map.set(applicationId, obj);
    flag = true;
  }
  return flag;
}
let closure_0 = { displayNoun: GameOrganizationInviteConstants.GameOrganizationDisplayNouns.GUILD, characterMode: GameOrganizationInviteConstants.GameOrganizationCharacterMode.SINGLE };
let map = new Map();
let _Map1 = map;
const OfflineCacheStore = get_initializedDefault.OfflineCacheStore;
class GameOrganizationApplicationConfigStore extends OfflineCacheStore {
  initialize(arg0) {
    let obj = arg0;
    const _Map = Map;
    const _Object = Object;
    if (arg0 == null) {
      obj = {};
    }
    _Map1 = new _Map(entries(obj));
  }
  getUserAgnosticState() {
    return Object.fromEntries(_Map1);
  }
  getConfigs() {
    return _Map1;
  }
  getConfig(arg0) {
    let value;
    if (null != arg0) {
      value = _Map1.get(arg0);
    }
    if (value == null) {
      value = closure_0;
    }
    return value;
  }
}
const prototype = GameOrganizationApplicationConfigStore.prototype;
GameOrganizationApplicationConfigStore.displayName = "GameOrganizationApplicationConfigStore";
GameOrganizationApplicationConfigStore.persistKey = "GameOrganizationApplicationConfigStore";
let obj = {
  GAME_ORGANIZATION_LINK_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_FETCH_SUCCESS: handleOrganizationUpdate,
  LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleLinkableOrganizationsFetchSuccess(arg0) {
    let applicationConfig;
    let applicationId;
    ({ applicationId, applicationConfig } = arg0);
    const value = _Map1.get(applicationId);
    let displayNoun;
    if (value != null) {
      displayNoun = value.displayNoun;
    }
    let flag = displayNoun !== applicationConfig.display_noun;
    if (!flag) {
      let characterMode;
      if (value != null) {
        characterMode = value.characterMode;
      }
      flag = characterMode !== applicationConfig.character_mode;
    }
    if (flag) {
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map(_Map1);
      _Map1 = map;
      const obj = { displayNoun: null, characterMode: null };
      ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = applicationConfig);
      const result = map.set(applicationId, obj);
      flag = true;
    }
    return flag;
  },
  GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function handleInviteResolveSuccess(invite) {
    invite = invite.invite;
    const id = invite.application.id;
    const application_config = invite.application_config;
    const value = _Map1.get(id);
    let displayNoun;
    if (value != null) {
      displayNoun = value.displayNoun;
    }
    let flag = displayNoun !== application_config.display_noun;
    if (!flag) {
      let characterMode;
      if (value != null) {
        characterMode = value.characterMode;
      }
      flag = characterMode !== application_config.character_mode;
    }
    if (flag) {
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map(_Map1);
      _Map1 = map;
      const obj = { displayNoun: null, characterMode: null };
      ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = application_config);
      const result = map.set(id, obj);
      flag = true;
    }
    return flag;
  },
  INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleInvitableOrganizationsFetchSuccess(arg0) {
    let flag = false;
    const iter = arg0.gameOrganizations[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (storeConfig(nextResult.application.id, nextResult.application_config)) {
        flag = true;
      }
      continue;
    }
    return flag;
  }
};
const gameOrganizationApplicationConfigStore = new GameOrganizationApplicationConfigStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationApplicationConfigStore.tsx");

export default gameOrganizationApplicationConfigStore;
