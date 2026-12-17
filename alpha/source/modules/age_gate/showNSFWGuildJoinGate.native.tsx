// Module ID: 7813
// Function ID: 7814
// Name: showNSFWGuildJoinGate
// Dependencies: [5894, 7814, 2127, 2]
// Exports: showNSFWGuildJoinGate

// Module 7813 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7814, dependencyMap.paths), obj2);
}
