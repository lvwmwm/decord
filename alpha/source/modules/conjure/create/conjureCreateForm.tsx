// Module ID: 19926
// Function ID: 19927
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19926 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult14, guildId) {
  let closure_0 = guildId;
  return tmpResult14.some((id) => id.id === guildId);
}
