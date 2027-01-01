// Module ID: 11523
// Function ID: 11524
// Name: conjureQueuedMessage
// Dependencies: [19, 7981, 11156, 504, 5405, 1114, 4499, 2]
// Exports: queuedMessageActionHandler, queuedPreview, queuedUserMessages, useAnnounceQueuedMessages, useConjureQueuedMessages, useConjureQueuedSteerable

// Module 11523 (conjureQueuedMessage)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import shared from "shared" /* 5405 */;
import conjureChatConnection from "conjureChatConnection" /* 11156 */;
import react from "react" /* 19 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f103971 = (role) => "user" === role.role && "queued" === role.disposition;
const result = size.fileFinishedImporting("modules/conjure/chat/conjureQueuedMessage.tsx");

export function queuedMessageActionHandler(projectId, message, stateFromStores) {
  let closure_0 = projectId;
  if ("user" === message.role) {
    if ("queued" === message.disposition) {
      if (null != message.user_id) {
        if (message.user_id === stateFromStores) {
          return (arg0) => {
            const obj = conjureChatConnection;
            return obj.sendQueuedMessageAction(projectId, message.id, arg0);
          };
        }
      }
    }
  }
}
export function queuedUserMessages(arr) {
  let items = arg1;
  if (arg1 === undefined) {
    items = [];
  }
  const found = arr.filter(f103971);
  let tmp3 = found;
  if (0 !== items.length) {
    const items1 = [];
    HermesBuiltin.arraySpread(items1, items, HermesBuiltin.arraySpread(items1, found, 0));
    tmp3 = items1;
  }
  return tmp3;
}
export function useConjureQueuedMessages(projectId) {
  let stateFromStores1;
  _require = projectId;
  let items = [ConjureChatStore];
  let items1 = [projectId];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => ConjureChatStore.getMessages(projectId), items1);
  const items2 = [ConjureChatStore];
  const items3 = [projectId];
  const obj2 = require("get initialized");
  stateFromStores1 = obj2.useStateFromStores(items2, () => ConjureChatStore.getQueuedMessages(projectId), items3);
  const items4 = [stateFromStores, stateFromStores1];
  return react.useMemo(() => {
    let items = stateFromStores1;
    const arr = stateFromStores;
    if (stateFromStores1 === undefined) {
      items = [];
    }
    const found = arr.filter(f103971);
    let tmp3 = found;
    if (0 !== items.length) {
      const items1 = [];
      HermesBuiltin.arraySpread(items1, items, HermesBuiltin.arraySpread(items1, found, 0));
      tmp3 = items1;
    }
    return tmp3;
  }, items4);
}
export function useAnnounceQueuedMessages(queued) {
  let current = queued;
  const ref = react.useRef([]);
  const items = [queued];
  const effect = react.useEffect(() => {
    current = ref.current;
    ref.current = current;
    const arr = current;
    if (current.some((item) => {
      let closure_0 = item;
      return !current.some((id) => id.id === id.id);
    })) {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl2.intl;
      const obj = { count: arr.length };
      announce(intl.formatToPlainString(_modDef4499.REnNUn, obj), "polite");
    }
  }, items);
}
export function useConjureQueuedSteerable(projectId) {
  _require = projectId;
  const items = [ConjureChatStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => !ConjureChatStore.isSaving(projectId), items1);
}
export function queuedPreview(arg0) {
  if (null != arg0[arg0.length - 1]) {
    let content;
    if ("" !== arg0[arg0.length - 1].content) {
      content = tmp.content;
    } else {
      const intl = intl2.intl;
      content = intl.string(_modDef4499["07XimM"]);
    }
    return content;
  }
}
