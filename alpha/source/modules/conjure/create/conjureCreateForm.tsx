// Module ID: 19527
// Function ID: 19528
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19527 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult12, guildId) {
  let closure_0 = guildId;
  return tmpResult12.some((id) => id.id === guildId);
}
