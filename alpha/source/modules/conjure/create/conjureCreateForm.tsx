// Module ID: 19862
// Function ID: 19863
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19862 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult14, guildId) {
  let closure_0 = guildId;
  return tmpResult14.some((id) => id.id === guildId);
}
