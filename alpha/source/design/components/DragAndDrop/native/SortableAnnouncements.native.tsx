// Module ID: 15265
// Function ID: 15266
// Name: SortableAnnouncements
// Dependencies: [551, 5306, 1114, 2277, 2]
// Exports: announceDrop, announceMove, announceMoved, announcePickUp

// Module 15265 (SortableAnnouncements)
import debounceDefault from "debounce" /* 551 */;
import intl3 from "intl" /* 1114 */;
import _modDef2277 from "module_2277" /* 2277 */;
import shared from "shared" /* 5306 */;
import size from "module_2" /* 2 */;

let closure_3 = debounceDefault((intl) => {
  const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
  AccessibilityAnnouncer.announce(intl);
}, 200);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableAnnouncements.native.tsx");

export function announcePickUp(itemName) {
  const tmp = null != itemName && "" !== itemName;
  if (tmp) {
    const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = intl3.intl;
    const obj = { itemName };
    announce(intl.formatToPlainString(_modDef2277["nZJq+A"], obj));
  }
}
export function announceMove(itemName, arg1) {
  const tmp = null != itemName && "" !== itemName;
  if (tmp) {
    let formatToPlainStringResult;
    if ("before" === arg1) {
      const intl = intl3.intl;
      const obj = { itemName };
      formatToPlainStringResult = intl.formatToPlainString(_modDef2277.bZpyGN, obj);
    } else if ("after" === arg1) {
      const intl2 = intl3.intl;
      const obj2 = { itemName };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef2277.YZ6nme, obj2);
    }
    if (null != formatToPlainStringResult) {
      closure_3(formatToPlainStringResult);
    }
  }
}
export function announceMoved(accessibilityLabel, before) {
  const tmp = null != accessibilityLabel && "" !== accessibilityLabel;
  if (tmp) {
    let formatToPlainStringResult;
    if ("before" === before) {
      const intl = intl3.intl;
      const obj = { itemName: accessibilityLabel };
      formatToPlainStringResult = intl.formatToPlainString(_modDef2277.bZpyGN, obj);
    } else if ("after" === before) {
      const intl2 = intl3.intl;
      const obj2 = { itemName: accessibilityLabel };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef2277.YZ6nme, obj2);
    }
    if (null != formatToPlainStringResult) {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(formatToPlainStringResult);
    }
  }
}
export function announceDrop() {
  closure_3.flush();
  const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
  const announce = AccessibilityAnnouncer.announce;
  const intl = intl3.intl;
  announce(intl.string(_modDef2277.HfIHG1));
}
