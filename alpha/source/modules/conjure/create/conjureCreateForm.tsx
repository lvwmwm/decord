// Module ID: 19727
// Function ID: 19728
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19727 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult11, guildId) {
  let closure_0 = guildId;
  return tmpResult11.some((id) => id.id === guildId);
}
