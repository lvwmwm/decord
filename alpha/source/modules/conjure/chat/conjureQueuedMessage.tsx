// Module ID: 19264
// Function ID: 19265
// Name: conjureQueuedMessage
// Dependencies: [19, 7807, 7879, 504, 1113, 4381, 2]
// Exports: queuedMessageActionHandler, queuedPreview, queuedUserMessages, useConjureQueuedMessages, useConjureQueuedSteerable

// Module 19264 (conjureQueuedMessage)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import conjureChatConnection from "conjureChatConnection" /* 7879 */;
import react from "react" /* 19 */;
import ConjureChatStore from "ConjureChatStore" /* 7807 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f119154 = (role) => "user" === role.role && "queued" === role.disposition;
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
  const found = arr.filter(f119154);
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
    const found = arr.filter(f119154);
    let tmp3 = found;
    if (0 !== items.length) {
      const items1 = [];
      HermesBuiltin.arraySpread(items1, items, HermesBuiltin.arraySpread(items1, found, 0));
      tmp3 = items1;
    }
    return tmp3;
  }, items4);
}
export function useConjureQueuedSteerable(projectId) {
  _require = projectId;
  const items = [ConjureChatStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => !ConjureChatStore.isSaving(projectId), items1);
}
export function queuedPreview(conjureQueuedMessages) {
  if (null != conjureQueuedMessages[conjureQueuedMessages.length - 1]) {
    let content;
    if ("" !== conjureQueuedMessages[conjureQueuedMessages.length - 1].content) {
      content = tmp.content;
    } else {
      const intl = intl2.intl;
      content = intl.string(_modDef4381["07XimM"]);
    }
    return content;
  }
}
