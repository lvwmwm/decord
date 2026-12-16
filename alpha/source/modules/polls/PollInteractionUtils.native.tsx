// Module ID: 12246
// Function ID: 12247
// Name: PollInteractionUtils
// Dependencies: [5740, 12247, 2126, 2]
// Exports: showVotesForAnswer

// Module 12246 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12247, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
