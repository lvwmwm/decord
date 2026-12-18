// Module ID: 19768
// Function ID: 19769
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19768 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult11, guildId) {
  let closure_0 = guildId;
  return tmpResult11.some((id) => id.id === guildId);
}
