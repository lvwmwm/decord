// Module ID: 19684
// Function ID: 19685
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19684 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult11, guildId) {
  let closure_0 = guildId;
  return tmpResult11.some((id) => id.id === guildId);
}
