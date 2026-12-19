// Module ID: 7795
// Function ID: 7796
// Name: showNSFWGuildJoinGate
// Dependencies: [5875, 7796, 2127, 2]
// Exports: showNSFWGuildJoinGate

// Module 7795 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7796, dependencyMap.paths), obj2);
}
