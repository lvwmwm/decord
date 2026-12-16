// Module ID: 8951
// Function ID: 8952
// Name: showSearchableDestinationListModal
// Dependencies: [5775, 5757, 1381, 7271, 2]
// Exports: default

// Module 8951 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import ChatInputUtils from "ChatInputUtils" /* 5775 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7271);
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
