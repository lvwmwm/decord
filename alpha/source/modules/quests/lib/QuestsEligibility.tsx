// Module ID: 9615
// Function ID: 9616
// Name: QuestsEligibility
// Dependencies: [1629, 2]
// Exports: getIsEligibleForQuests

// Module 9615 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
