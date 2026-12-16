// Module ID: 11884
// Function ID: 11885
// Name: ConversationNavigatorUtils
// Dependencies: [5365, 5750, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 11884 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5365 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(5750);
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
