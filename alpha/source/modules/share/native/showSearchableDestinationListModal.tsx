// Module ID: 8912
// Function ID: 8913
// Name: showSearchableDestinationListModal
// Dependencies: [5737, 5719, 1380, 7228, 2]
// Exports: default

// Module 8912 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1380 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import ChatInputUtils from "ChatInputUtils" /* 5737 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7228);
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
