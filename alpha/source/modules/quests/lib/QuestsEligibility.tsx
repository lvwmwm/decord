// Module ID: 9832
// Function ID: 9833
// Name: QuestsEligibility
// Dependencies: [1633, 2]
// Exports: getIsEligibleForQuests

// Module 9832 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
