// Module ID: 9116
// Function ID: 9117
// Name: ConversationNavigatorUtils
// Dependencies: [5278, 6184, 2]
// Exports: closeConversationsAndJumpToMessage

// Module 9116 (ConversationNavigatorUtils)
import RootNavigationRef from "RootNavigationRef" /* 5278 */;
import size from "module_2" /* 2 */;

let tmp;
const transitionToChannel = tmp(6184);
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
