// Module ID: 7823
// Function ID: 7824
// Name: showNSFWGuildJoinGate
// Dependencies: [5903, 7824, 2127, 2]
// Exports: showNSFWGuildJoinGate

// Module 7823 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7824, dependencyMap.paths), obj2);
}
