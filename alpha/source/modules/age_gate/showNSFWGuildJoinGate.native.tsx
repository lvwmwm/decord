// Module ID: 7897
// Function ID: 7898
// Name: showNSFWGuildJoinGate
// Dependencies: [5974, 7898, 2128, 2]
// Exports: showNSFWGuildJoinGate

// Module 7897 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7898, dependencyMap.paths), obj2);
}
