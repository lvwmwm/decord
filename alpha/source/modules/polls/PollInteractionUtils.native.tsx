// Module ID: 12573
// Function ID: 12574
// Name: PollInteractionUtils
// Dependencies: [5832, 12574, 2128, 2]
// Exports: showVotesForAnswer

// Module 12573 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12574, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
