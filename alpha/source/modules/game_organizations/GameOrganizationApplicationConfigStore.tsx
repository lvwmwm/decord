// Module ID: 11570
// Function ID: 11571
// Name: GameOrganizationApplicationConfigStore
// Dependencies: [11567, 504, 572, 2]

// Module 11570 (GameOrganizationApplicationConfigStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import size from "module_2" /* 2 */;

function storeConfig(id, application_config) {
  const value = map.get(id);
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
    map = new Map(map);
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
  const value = map.get(applicationId);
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
    map = new Map(map);
    const obj = { displayNoun: null, characterMode: null };
    ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = applicationConfig);
    const result = map.set(applicationId, obj);
    flag = true;
  }
  return flag;
}
let closure_0 = { displayNoun: GameOrganizationInviteConstants.GameOrganizationDisplayNouns.GUILD, characterMode: GameOrganizationInviteConstants.GameOrganizationCharacterMode.SINGLE };
let map = new Map();
const Store = get_initializedDefault.Store;
class GameOrganizationApplicationConfigStore extends Store {
  getConfigs() {
    return map;
  }
  getConfig(arg0) {
    let value;
    if (null != arg0) {
      value = map.get(arg0);
    }
    if (value == null) {
      value = closure_0;
    }
    return value;
  }
}
const prototype = GameOrganizationApplicationConfigStore.prototype;
GameOrganizationApplicationConfigStore.displayName = "GameOrganizationApplicationConfigStore";
let obj = {
  GAME_ORGANIZATION_LINK_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_FETCH_SUCCESS: handleOrganizationUpdate,
  LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleLinkableOrganizationsFetchSuccess(arg0) {
    let applicationConfig;
    let applicationId;
    ({ applicationId, applicationConfig } = arg0);
    const value = map.get(applicationId);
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
      map = new Map(map);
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
    const value = map.get(id);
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
      map = new Map(map);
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
