// Module ID: 7672
// Function ID: 7673
// Name: showNSFWGuildJoinGate
// Dependencies: [5757, 7673, 2124, 2]
// Exports: showNSFWGuildJoinGate

// Module 7672 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7673, dependencyMap.paths), obj2);
}
