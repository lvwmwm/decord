// Module ID: 12244
// Function ID: 12245
// Name: PollInteractionUtils
// Dependencies: [5740, 12245, 2126, 2]
// Exports: showVotesForAnswer

// Module 12244 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12245, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
