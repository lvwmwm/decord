// Module ID: 9129
// Function ID: 9130
// Name: showSearchableDestinationListModal
// Dependencies: [5921, 5903, 1382, 7421, 2]
// Exports: default

// Module 9129 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import ChatInputUtils from "ChatInputUtils" /* 5921 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7421);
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
