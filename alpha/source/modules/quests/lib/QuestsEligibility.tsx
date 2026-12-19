// Module ID: 9804
// Function ID: 9805
// Name: QuestsEligibility
// Dependencies: [1633, 2]
// Exports: getIsEligibleForQuests

// Module 9804 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
