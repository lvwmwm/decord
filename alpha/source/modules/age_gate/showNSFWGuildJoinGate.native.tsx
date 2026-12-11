// Module ID: 7727
// Function ID: 7728
// Name: showNSFWGuildJoinGate
// Dependencies: [5809, 7728, 2125, 2]
// Exports: showNSFWGuildJoinGate

// Module 7727 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7728, dependencyMap.paths), obj2);
}
