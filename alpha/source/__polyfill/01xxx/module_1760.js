// Module ID: 1760
// Function ID: 1761
// Dependencies: [1716, 1723]
// Exports: createSynchronizable

// Module 1760
import WorkletsModule2 from "WorkletsModule" /* 1716 */;

let tmp3;
const registerCustomSerializable = tmp3(1723);

export function createSynchronizable(__initData, fixedType) {
  fixedType = undefined;
  if (fixedType != null) {
    fixedType = fixedType.fixedType;
  }
  const WorkletsModule = WorkletsModule2.WorkletsModule;
  let serializable = __initData;
  const createSynchronizable = WorkletsModule.createSynchronizable;
  if (!fixedType) {
    const tmp3Result = registerCustomSerializable;
    serializable = tmp3Result.createSerializable(__initData);
  }
  return globalThis.__synchronizableUnpacker(createSynchronizable(serializable, fixedType), fixedType);
}
