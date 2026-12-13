// Module ID: 19514
// Function ID: 19515
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19514 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult12, guildId) {
  let closure_0 = guildId;
  return tmpResult12.some((id) => id.id === guildId);
}
