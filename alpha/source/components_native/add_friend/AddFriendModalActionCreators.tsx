// Module ID: 15283
// Function ID: 15284
// Name: AddFriendModalActionCreators
// Dependencies: [1389, 5806, 15284, 2125, 2]

// Module 15283 (AddFriendModalActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let obj = {
  openAddFriendModalDeeplink() {
    const obj = ModalActionCreatorsDefault;
    obj.pushLazy(asyncRequire(15284, dependencyMap.paths));
  },
  openAddFriendModal(sourceMetadata) {
    if (null != UserStore.getCurrentUser()) {
      const obj2 = { sourceMetadata };
      const obj = ModalActionCreatorsDefault;
      obj.pushLazy(asyncRequire(15284, dependencyMap.paths), obj2);
    }
  }
};
const result = size.fileFinishedImporting("components_native/add_friend/AddFriendModalActionCreators.tsx");

export default obj;
