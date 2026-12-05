// Module ID: 7669
// Function ID: 7670
// Name: showNSFWGuildJoinGate
// Dependencies: [5754, 7670, 2124, 2]
// Exports: showNSFWGuildJoinGate

// Module 7669 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7670, dependencyMap.paths), obj2);
}
