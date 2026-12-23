// Module ID: 1763
// Function ID: 1764
// Dependencies: [1719, 1726]
// Exports: createSynchronizable

// Module 1763
import WorkletsModule2 from "WorkletsModule" /* 1719 */;

let tmp3;
const registerCustomSerializable = tmp3(1726);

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
