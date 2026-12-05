// Module ID: 11961
// Function ID: 11962
// Name: PollInteractionUtils
// Dependencies: [5616, 11962, 2124, 2]
// Exports: showVotesForAnswer

// Module 11961 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(11962, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
