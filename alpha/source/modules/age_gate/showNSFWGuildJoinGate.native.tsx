// Module ID: 7896
// Function ID: 7897
// Name: showNSFWGuildJoinGate
// Dependencies: [5973, 7897, 2128, 2]
// Exports: showNSFWGuildJoinGate

// Module 7896 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7897, dependencyMap.paths), obj2);
}
