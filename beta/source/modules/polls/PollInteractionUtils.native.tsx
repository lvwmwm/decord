// Module ID: 12000
// Function ID: 12001
// Name: PollInteractionUtils
// Dependencies: [5619, 12001, 2124, 2]
// Exports: showVotesForAnswer

// Module 12000 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12001, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
