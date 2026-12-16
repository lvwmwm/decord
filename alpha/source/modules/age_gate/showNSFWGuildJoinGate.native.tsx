// Module ID: 7798
// Function ID: 7799
// Name: showNSFWGuildJoinGate
// Dependencies: [5878, 7799, 2126, 2]
// Exports: showNSFWGuildJoinGate

// Module 7798 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7799, dependencyMap.paths), obj2);
}
