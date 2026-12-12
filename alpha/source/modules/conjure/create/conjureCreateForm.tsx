// Module ID: 19506
// Function ID: 19507
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19506 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult11, guildId) {
  let closure_0 = guildId;
  return tmpResult11.some((id) => id.id === guildId);
}
