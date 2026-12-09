// Module ID: 8973
// Function ID: 8974
// Name: showSearchableDestinationListModal
// Dependencies: [5790, 5772, 1381, 7286, 2]
// Exports: default

// Module 8973 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import ChatInputUtils from "ChatInputUtils" /* 5790 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7286);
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
