// Module ID: 9217
// Function ID: 9218
// Name: showSearchableDestinationListModal
// Dependencies: [5991, 5973, 1383, 7491, 2]
// Exports: default

// Module 9217 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import ChatInputUtils from "ChatInputUtils" /* 5991 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7491);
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
