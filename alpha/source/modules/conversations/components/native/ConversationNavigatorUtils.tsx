// Module ID: 11969
// Function ID: 11970
// Name: ConversationNavigatorUtils
// Dependencies: [5414, 5799, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 11969 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5414 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(5799);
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
