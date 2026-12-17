// Module ID: 9816
// Function ID: 9817
// Name: QuestsEligibility
// Dependencies: [1633, 2]
// Exports: getIsEligibleForQuests

// Module 9816 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
