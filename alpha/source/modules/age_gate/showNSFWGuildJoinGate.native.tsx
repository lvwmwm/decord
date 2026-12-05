// Module ID: 7696
// Function ID: 7697
// Name: showNSFWGuildJoinGate
// Dependencies: [5783, 7697, 2124, 2]
// Exports: showNSFWGuildJoinGate

// Module 7696 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7697, dependencyMap.paths), obj2);
}
