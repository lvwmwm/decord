// Module ID: 19457
// Function ID: 19458
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19457 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(arr, guildId) {
  let closure_0 = guildId;
  return arr.some((id) => id.id === guildId);
}
