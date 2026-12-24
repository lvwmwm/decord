// Module ID: 20716
// Function ID: 20717
// Name: ConversationCacheManager
// Dependencies: [12485, 16100, 8614, 12345, 7785, 2]

// Module 20716 (ConversationCacheManager)
import SelectedConversationStoreDefault from "SelectedConversationStore" /* 12345 */;
import ChannelConversationsStore from "ChannelConversationsStore" /* 12485 */;
import ConversationPreviewStore from "ConversationPreviewStore" /* 16100 */;
import ConversationStore from "ConversationStore" /* 8614 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;
import size from "module_2" /* 2 */;

let set;

function prune() {
  set = new Set();
  for (const item10011 of items) {
    let retainedConversationIds = item10011.getRetainedConversationIds();
    for (const item10018 of retainedConversationIds) {
      let addResult = set.add(item10018);
      continue;
    }
    continue;
  }
  ConversationStore.retainWhere((arg0) => set.has(arg0));
}
const items = [ChannelConversationsStore, ConversationPreviewStore, SelectedConversationStoreDefault];
class ConversationCacheManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const obj = { CHANNEL_CONVERSATIONS_FETCH_SUCCESS: prune, CONVERSATION_PREVIEW_OPEN: prune, CONVERSATION_FETCH_SUCCESS: prune, CONVERSATION_FETCH_FAILURE: prune, CONVERSATION_MESSAGES_FETCH_SUCCESS: prune, SET_SELECTED_CONVERSATION: prune, CLEAR_CONVERSATION_SELECTION: prune, CHANNEL_SELECT: prune, CHANNEL_DELETE: prune, GUILD_DELETE: prune, LOGOUT: prune };
    applyArgumentsResult.actions = obj;
    return applyArgumentsResult;
  }
}
const conversationCacheManager = new ConversationCacheManager();
const result = size.fileFinishedImporting("modules/conversations/ConversationCacheManager.tsx");

export default conversationCacheManager;
