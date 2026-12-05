// Module ID: 11845
// Function ID: 11846
// Name: ConversationNavigatorUtils
// Dependencies: [5363, 5747, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 11845 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5363 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(5747);
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigatorUtils.tsx");

export function closeConversationsAndJumpToMessage(channelId, id2) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (rootNavigationRef != null) {
    rootNavigationRef.goBack();
  }
  const tmpResult = transitionToChannel;
  tmpResult.transitionToMessage(channelId, id2, { navigationReplace: true });
}
export const ConversationNavigatorScreens = { LIST: "conversation_list", FOCUS: "conversation_focus" };
