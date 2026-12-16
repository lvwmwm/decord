// Module ID: 9103
// Function ID: 9104
// Name: showSearchableDestinationListModal
// Dependencies: [5896, 5878, 1382, 7396, 2]
// Exports: default

// Module 9103 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import ChatInputUtils from "ChatInputUtils" /* 5896 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7396);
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
