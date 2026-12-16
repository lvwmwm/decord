// Module ID: 12129
// Function ID: 12130
// Name: ConversationNavigatorUtils
// Dependencies: [5482, 5871, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 12129 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5482 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(5871);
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
