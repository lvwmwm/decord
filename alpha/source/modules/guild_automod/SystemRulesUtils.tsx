// Module ID: 20918
// Function ID: 20919
// Name: SystemRulesUtils
// Dependencies: [2]
// Exports: isDefaultRuleId

// Module 20918 (SystemRulesUtils)
import size from "module_2" /* 2 */;

const set = new Set(["1030554520465440818", "1582570202103681206"]);
const result = size.fileFinishedImporting("modules/guild_automod/SystemRulesUtils.tsx");

export function isDefaultRuleId(id) {
  const hasItem = null != id && set.has(id);
  return hasItem;
}
