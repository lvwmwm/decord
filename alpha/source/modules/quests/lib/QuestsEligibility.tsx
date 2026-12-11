// Module ID: 9721
// Function ID: 9722
// Name: QuestsEligibility
// Dependencies: [1631, 2]
// Exports: getIsEligibleForQuests

// Module 9721 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
