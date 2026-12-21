// Module ID: 15548
// Function ID: 15549
// Name: AddFriendModalActionCreators
// Dependencies: [1391, 5875, 15549, 2127, 2]

// Module 15548 (AddFriendModalActionCreators)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

let obj = {
  openAddFriendModalDeeplink() {
    const obj = ModalActionCreatorsDefault;
    obj.pushLazy(asyncRequire(15549, dependencyMap.paths));
  },
  openAddFriendModal(sourceMetadata) {
    if (null != UserStore.getCurrentUser()) {
      const obj2 = { sourceMetadata };
      const obj = ModalActionCreatorsDefault;
      obj.pushLazy(asyncRequire(15549, dependencyMap.paths), obj2);
    }
  }
};
const result = size.fileFinishedImporting("components_native/add_friend/AddFriendModalActionCreators.tsx");

export default obj;
