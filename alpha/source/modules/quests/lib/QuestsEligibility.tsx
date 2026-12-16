// Module ID: 9806
// Function ID: 9807
// Name: QuestsEligibility
// Dependencies: [1632, 2]
// Exports: getIsEligibleForQuests

// Module 9806 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1632 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
