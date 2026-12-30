// Module ID: 9219
// Function ID: 9220
// Name: showSearchableDestinationListModal
// Dependencies: [5992, 5974, 1383, 7492, 2]
// Exports: default

// Module 9219 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7492);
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
