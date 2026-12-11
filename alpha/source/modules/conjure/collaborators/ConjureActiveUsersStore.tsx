// Module ID: 7863
// Function ID: 7864
// Name: ConjureActiveUsersStore
// Dependencies: [504, 572, 2]

// Module 7863 (ConjureActiveUsersStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let closure_0 = [];
const map = new Map();
const Store = get_initializedDefault.Store;
class ConjureActiveUsersStore extends Store {
  getActiveUserIds(arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = closure_0;
    }
    return value;
  }
}
const prototype = ConjureActiveUsersStore.prototype;
const obj = {
  CONJURE_ACTIVE_USERS_SET: function handleActiveUsersSet(projectId) {
    const result = map.set(projectId.projectId, projectId.userIds);
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(connState) {
    const deleteResult = "open" !== connState.connState && map.delete(tmp);
    return deleteResult;
  }
};
const conjureActiveUsersStore = new ConjureActiveUsersStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/collaborators/ConjureActiveUsersStore.tsx");

export default conjureActiveUsersStore;
