// Module ID: 20502
// Function ID: 20503
// Name: ConversationPreviewStore
// Dependencies: [11987, 8515, 5876, 1458, 572, 2]

// Module 20502 (ConversationPreviewStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import LRUCacheDefault from "LRUCache" /* 1458 */;
import ConversationConstants from "ConversationConstants" /* 5876 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 11987 */;
import ConversationStore from "ConversationStore" /* 8515 */;
import size from "module_2" /* 2 */;

function removeMissingConversations() {
  let flag = false;
  const keys = navigation.keys();
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let obj = ConversationStore;
    let tmp4 = null == ConversationStore.getConversation(nextResult);
    if (tmp4) {
      tmp4 = null == obj.getRecordRequestId(tmp3);
    }
    if (tmp4) {
      let delResult = navigation.del(tmp3);
      flag = true;
    }
    continue;
  }
  return flag;
}
let obj = { max: ConversationConstants.MAX_PREVIEW_CONVERSATIONS };
let tmp3 = new LRUCacheDefault(obj);
class ConversationPreviewStore extends ConversationConsumerStore {
  initialize() {
    this.waitFor(ConversationStore);
  }
  hasConversation(arg0) {
    return navigation.has(arg0);
  }
  getRetainedConversationIds() {
    return navigation.keys();
  }
}
const prototype = ConversationPreviewStore.prototype;
ConversationPreviewStore.displayName = "ConversationPreviewStore";
const obj2 = {
  CONVERSATION_PREVIEW_OPEN: function handlePreviewOpen(conversationId) {
    conversationId = conversationId.conversationId;
    const obj = navigation;
    if (true === navigation.get(conversationId)) {
      return false;
    } else {
      const result = obj.set(conversationId, true);
    }
  },
  CONVERSATION_FETCH_FAILURE: removeMissingConversations,
  CHANNEL_DELETE: removeMissingConversations,
  GUILD_DELETE: removeMissingConversations,
  LOGOUT: function handleLogout() {
    navigation.reset();
  }
};
const conversationPreviewStore = new ConversationPreviewStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conversations/ConversationPreviewStore.tsx");

export default conversationPreviewStore;
