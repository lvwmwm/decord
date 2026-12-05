// Module ID: 8976
// Function ID: 8977
// Name: showSearchableDestinationListModal
// Dependencies: [5801, 5783, 1381, 7295, 2]
// Exports: default

// Module 8976 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import ChatInputUtils from "ChatInputUtils" /* 5801 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7295);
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
