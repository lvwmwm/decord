// Module ID: 9215
// Function ID: 9216
// Name: showSearchableDestinationListModal
// Dependencies: [5989, 5971, 1383, 7489, 2]
// Exports: default

// Module 9215 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import ChatInputUtils from "ChatInputUtils" /* 5989 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7489);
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
