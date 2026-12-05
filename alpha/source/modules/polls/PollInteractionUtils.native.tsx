// Module ID: 11909
// Function ID: 11910
// Name: PollInteractionUtils
// Dependencies: [5645, 11910, 2124, 2]
// Exports: showVotesForAnswer

// Module 11909 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(11910, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
