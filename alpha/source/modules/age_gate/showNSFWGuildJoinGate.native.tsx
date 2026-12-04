// Module ID: 7694
// Function ID: 7695
// Name: showNSFWGuildJoinGate
// Dependencies: [5783, 7695, 2124, 2]
// Exports: showNSFWGuildJoinGate

// Module 7694 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7695, dependencyMap.paths), obj2);
}
