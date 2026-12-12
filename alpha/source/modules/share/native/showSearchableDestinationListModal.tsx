// Module ID: 9025
// Function ID: 9026
// Name: showSearchableDestinationListModal
// Dependencies: [5827, 5809, 1381, 7326, 2]
// Exports: default

// Module 9025 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import ChatInputUtils from "ChatInputUtils" /* 5827 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7326);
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
