// Module ID: 12345
// Function ID: 12346
// Name: SelectedConversationStore
// Dependencies: [5250, 12346, 572, 2]

// Module 12345 (SelectedConversationStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 12346 */;
import size from "module_2" /* 2 */;

let _null;

function resetState() {
  let c1 = null;
  closure_2 = 0;
  closure_3 = 0;
  closure_4 = null;
}
let closure_2 = 0;
let closure_3 = 0;
let closure_4 = null;
class SelectedConversationStore extends ConversationConsumerStore {
  initialize() {
    this.waitFor(ChannelStore);
  }
  getSelectedConversationId(channelId) {
    channelId = undefined;
    if (_null != null) {
      channelId = _null.channelId;
    }
    let conversationId = null;
    if (channelId === channelId) {
      conversationId = _null.conversationId;
    }
    return conversationId;
  }
  getRetainedConversationIds() {
    let items;
    if (null == _null) {
      items = [];
    } else {
      items = [_null.conversationId];
    }
    return items;
  }
  getFocusRequest() {
    let tmp = null;
    if (closure_2 !== closure_3) {
      tmp = closure_4;
    }
    return tmp;
  }
  consumeFocusRequest() {
    closure_3 = closure_2;
    return this.getFocusRequest();
  }
}
const prototype = SelectedConversationStore.prototype;
SelectedConversationStore.displayName = "SelectedConversationStore";
const obj = {
  SET_SELECTED_CONVERSATION: function handleSetSelectedConversation(channelId) {
    let c1 = { channelId: channelId.channelId, conversationId: channelId.conversationId };
  },
  CLEAR_CONVERSATION_SELECTION: function handleClearConversationSelection(conversationId) {
    conversationId = conversationId.conversationId;
    let channelId1;
    const channelId = conversationId.channelId;
    if (_null != null) {
      channelId1 = _null.channelId;
    }
    let tmp2 = channelId1 === channelId;
    if (tmp2) {
      if (null == conversationId || _null.conversationId === conversationId) {
        _null = null;
        closure_3 = closure_2;
        closure_4 = null;
      }
      tmp2 = tmp3;
    }
    return tmp2;
  },
  CHANNEL_SELECT: function handleChannelSelect(arg0) {
    if (null != _null) {
      if (_null.channelId !== tmp) {
        _null = null;
        closure_3 = closure_2;
        closure_4 = null;
      }
    }
    return false;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    let channelId;
    channel = channel.channel;
    if (_null != null) {
      channelId = _null.channelId;
    }
    if (channelId !== channel.id) {
      return false;
    } else {
      _null = null;
      closure_3 = closure_2;
      closure_4 = null;
    }
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    let tmp = !("unavailable" in guild) || true !== guild.unavailable;
    if (tmp) {
      const tmp4 = null != _null && null == ChannelStore.getChannel(_null.channelId);
      if (tmp4) {
        _null = null;
        closure_3 = closure_2;
        closure_4 = null;
      }
      tmp = tmp4;
    }
    return tmp;
  },
  CONVERSATION_FOCUS_REQUEST: function handleConversationFocusRequest(messageId) {
    messageId = messageId.messageId;
    closure_2 = closure_2 + 1;
    if (messageId == null) {
      messageId = null;
    }
    closure_4 = { messageId };
  },
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
};
const selectedConversationStore = new SelectedConversationStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/conversations/SelectedConversationStore.tsx");

export default selectedConversationStore;
