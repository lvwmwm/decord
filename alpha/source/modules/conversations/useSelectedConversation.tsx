// Module ID: 12442
// Function ID: 12443
// Name: useSelectedConversation
// Dependencies: [8612, 12443, 504, 2]
// Exports: default

// Module 12442 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8612 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12443 */;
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
