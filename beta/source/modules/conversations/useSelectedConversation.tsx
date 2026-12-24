// Module ID: 12336
// Function ID: 12337
// Name: useSelectedConversation
// Dependencies: [8610, 12337, 504, 2]
// Exports: default

// Module 12336 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8610 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12337 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conversations/useSelectedConversation.tsx");

export default function useSelectedConversation(arg0) {
  let closure_0;
  _require = arg0;
  const items = [SelectedConversationStore, ConversationStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ConversationStore.getConversation(SelectedConversationStore.getSelectedConversationId(closure_0)), items1);
};
