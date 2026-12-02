// Module ID: 7625
// Function ID: 7626
// Name: showNSFWGuildJoinGate
// Dependencies: [6188, 7626, 2121, 2]
// Exports: showNSFWGuildJoinGate

// Module 7625 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7626, dependencyMap.paths), obj2);
}
