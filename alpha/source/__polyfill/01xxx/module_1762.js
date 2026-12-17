// Module ID: 1762
// Function ID: 1763
// Dependencies: [1718, 1725]
// Exports: createSynchronizable

// Module 1762
import WorkletsModule2 from "WorkletsModule" /* 1718 */;

let tmp3;
const registerCustomSerializable = tmp3(1725);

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
