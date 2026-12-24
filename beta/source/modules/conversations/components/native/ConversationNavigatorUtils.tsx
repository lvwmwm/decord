// Module ID: 12484
// Function ID: 12485
// Name: ConversationNavigatorUtils
// Dependencies: [5542, 5963, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 12484 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5542 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(5963);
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
