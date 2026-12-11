// Module ID: 12097
// Function ID: 12098
// Name: PollInteractionUtils
// Dependencies: [5671, 12098, 2125, 2]
// Exports: showVotesForAnswer

// Module 12097 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12098, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
