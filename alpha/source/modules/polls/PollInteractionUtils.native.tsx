// Module ID: 12459
// Function ID: 12460
// Name: PollInteractionUtils
// Dependencies: [5736, 12460, 2127, 2]
// Exports: showVotesForAnswer

// Module 12459 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12460, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
