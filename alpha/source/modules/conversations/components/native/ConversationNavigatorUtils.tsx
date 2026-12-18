// Module ID: 12172
// Function ID: 12173
// Name: ConversationNavigatorUtils
// Dependencies: [5473, 5895, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 12172 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5473 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(5895);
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
