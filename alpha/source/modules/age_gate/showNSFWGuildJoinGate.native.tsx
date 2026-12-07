// Module ID: 7670
// Function ID: 7671
// Name: showNSFWGuildJoinGate
// Dependencies: [5755, 7671, 2124, 2]
// Exports: showNSFWGuildJoinGate

// Module 7670 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7671, dependencyMap.paths), obj2);
}
