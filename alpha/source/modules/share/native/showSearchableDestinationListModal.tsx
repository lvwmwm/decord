// Module ID: 8949
// Function ID: 8950
// Name: showSearchableDestinationListModal
// Dependencies: [5773, 5755, 1381, 7269, 2]
// Exports: default

// Module 8949 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import ChatInputUtils from "ChatInputUtils" /* 5773 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7269);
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
