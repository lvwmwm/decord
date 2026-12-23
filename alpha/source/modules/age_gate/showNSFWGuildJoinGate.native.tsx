// Module ID: 7895
// Function ID: 7896
// Name: showNSFWGuildJoinGate
// Dependencies: [5973, 7896, 2128, 2]
// Exports: showNSFWGuildJoinGate

// Module 7895 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7896, dependencyMap.paths), obj2);
}
