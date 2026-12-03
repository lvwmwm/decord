// Module ID: 11841
// Function ID: 11842
// Name: PollInteractionUtils
// Dependencies: [5581, 11842, 2123, 2]
// Exports: showVotesForAnswer

// Module 11841 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(11842, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
