// Module ID: 15157
// Function ID: 15158
// Name: AddFriendModalActionCreators
// Dependencies: [1389, 5754, 15158, 2124, 2]

// Module 15157 (AddFriendModalActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let obj = {
  openAddFriendModalDeeplink() {
    const obj = ModalActionCreatorsDefault;
    obj.pushLazy(asyncRequire(15158, dependencyMap.paths));
  },
  openAddFriendModal(sourceMetadata) {
    if (null != UserStore.getCurrentUser()) {
      const obj2 = { sourceMetadata };
      const obj = ModalActionCreatorsDefault;
      obj.pushLazy(asyncRequire(15158, dependencyMap.paths), obj2);
    }
  }
};
const result = size.fileFinishedImporting("components_native/add_friend/AddFriendModalActionCreators.tsx");

export default obj;
