// Module ID: 12793
// Function ID: 12794
// Name: PollInteractionUtils
// Dependencies: [5835, 12794, 2128, 2]
// Exports: showVotesForAnswer

// Module 12793 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12794, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
