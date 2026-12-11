// Module ID: 11827
// Function ID: 11828
// Name: GameOrganizationGameStore
// Dependencies: [504, 572, 2]

// Module 11827 (GameOrganizationGameStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

function storeGame(id, game) {
  let flag = undefined !== game;
  if (flag) {
    const value = map.get(id);
    if (null != value) {
      let tmp4;
      if (null != game) {
        tmp4 = value.id === game.id && value.name === game.name;
        if (tmp4) {
          const icon = value.icon;
          let type;
          if (icon != null) {
            type = icon.type;
          }
          const icon2 = game.icon;
          let type1;
          if (icon2 != null) {
            type1 = icon2.type;
          }
          tmp4 = type === type1;
        }
        if (tmp4) {
          let value3;
          if (value.icon != null) {
            value3 = iter.value;
          }
          let value4;
          if (game.icon != null) {
            value4 = iter2.value;
          }
          tmp4 = value3 === value4;
        }
      }
      flag = !tmp4;
    }
    tmp4 = value === game;
  }
  if (flag) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map(map);
    const result = map.set(id, game);
    flag = true;
  }
  return flag;
}
function handleOrganizationUpdate(gameOrganization) {
  return storeGame(gameOrganization.gameOrganization.applicationId, gameOrganization.game);
}
let map = new Map();
const Store = get_initializedDefault.Store;
class GameOrganizationGameStore extends Store {
  getGames() {
    return map;
  }
  getGame(arg0) {
    let value;
    if (null != arg0) {
      value = map.get(arg0);
    }
    if (value == null) {
      value = null;
    }
    return value;
  }
}
const prototype = GameOrganizationGameStore.prototype;
GameOrganizationGameStore.displayName = "GameOrganizationGameStore";
const obj = {
  GAME_ORGANIZATION_LINK_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_FETCH_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function handleInviteResolveSuccess(invite) {
    invite = invite.invite;
    return storeGame(invite.application.id, invite.game);
  },
  INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleInvitableOrganizationsFetchSuccess(arg0) {
    let flag = false;
    const iter = arg0.gameOrganizations[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (storeGame(nextResult.application.id, nextResult.game)) {
        flag = true;
      }
      continue;
    }
    return flag;
  }
};
const gameOrganizationGameStore = new GameOrganizationGameStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationGameStore.tsx");

export default gameOrganizationGameStore;
