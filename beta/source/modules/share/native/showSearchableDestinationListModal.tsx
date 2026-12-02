// Module ID: 8999
// Function ID: 9000
// Name: showSearchableDestinationListModal
// Dependencies: [5286, 6188, 1380, 7367, 2]
// Exports: default

// Module 8999 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1380 */;
import ChatInputUtils from "ChatInputUtils" /* 5286 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7367);
const result = size.fileFinishedImporting("modules/share/native/showSearchableDestinationListModal.tsx");

export default function showSearchableDestinationListModal(promise, merged, c3) {
  let obj3;
  const obj = ChatInputUtils;
  obj.dismissKeyboard();
  const pushLazy = ModalActionCreatorsDefault.pushLazy;
  ModalActionCreatorsDefault;
  const obj2 = PlatformUtils;
  if (!obj2.isIOS()) {
    obj3 = { presentation: "modal" };
  } else {
    useIsWindowLarge;
  }
  return pushLazy(promise, merged, c3, obj3);
};
