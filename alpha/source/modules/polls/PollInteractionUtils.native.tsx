// Module ID: 12042
// Function ID: 12043
// Name: PollInteractionUtils
// Dependencies: [5634, 12043, 2125, 2]
// Exports: showVotesForAnswer

// Module 12042 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12043, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
