// Module ID: 7674
// Function ID: 7675
// Name: showNSFWGuildJoinGate
// Dependencies: [5758, 7675, 2124, 2]
// Exports: showNSFWGuildJoinGate

// Module 7674 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7675, dependencyMap.paths), obj2);
}
