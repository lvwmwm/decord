// Module ID: 8947
// Function ID: 8948
// Name: InterestPickerSessionStore
// Dependencies: [504, 572, 2]

// Module 8947 (InterestPickerSessionStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let picks;

const React = [];
let c1 = false;
let id = null;
const PersistedStore = get_initializedDefault.PersistedStore;
class InterestPickerSessionStore extends PersistedStore {
  initialize(ownerId) {
    let items;
    ownerId = undefined;
    if (ownerId != null) {
      ownerId = ownerId.ownerId;
    }
    if (null != ownerId) {
      picks = ownerId.picks;
      if (picks == null) {
        picks = [];
      }
      items = picks;
    } else {
      items = [];
    }
    let closure_0 = items;
    let ownerId1;
    if (ownerId != null) {
      ownerId1 = ownerId.ownerId;
    }
    if (ownerId1 == null) {
      ownerId1 = null;
    }
    id = ownerId1;
    c1 = false;
  }
  getState() {
    return { picks, ownerId: id };
  }
  getPicks() {
    const items = [...closure_0];
    return items;
  }
  isPickerOpen() {
    return c1;
  }
}
const prototype = InterestPickerSessionStore.prototype;
InterestPickerSessionStore.displayName = "InterestPickerSessionStore";
InterestPickerSessionStore.persistKey = "InterestPickerSessionStore";
const obj = {
  WATERWHEELS_INTEREST_PICKER_SET_PICKS: function handleSetPicks(gameIds) {
    const items = [...gameIds.gameIds];
    let closure_0 = items;
  },
  WATERWHEELS_INTEREST_PICKER_OPEN_CHANGE: function handleOpenChange(open) {
    open = open.open;
    if (c1 === open) {
      return false;
    } else {
      c1 = open;
    }
  },
  LOGOUT: function handleLogout() {
    let closure_0 = [];
    c1 = false;
    id = null;
  },
  CONNECTION_OPEN: function handleConnectionOpen(user) {
    user = user.user;
    const tmp = null != id && id !== user.id;
    if (tmp) {
      let closure_0 = [];
      c1 = false;
    }
    id = user.id;
  }
};
const interestPickerSessionStore = new InterestPickerSessionStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/waterwheels/interest/InterestPickerSessionStore.tsx");

export default interestPickerSessionStore;
