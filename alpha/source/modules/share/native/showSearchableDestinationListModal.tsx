// Module ID: 9009
// Function ID: 9010
// Name: showSearchableDestinationListModal
// Dependencies: [5824, 5806, 1381, 7320, 2]
// Exports: default

// Module 9009 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import ChatInputUtils from "ChatInputUtils" /* 5824 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7320);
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
