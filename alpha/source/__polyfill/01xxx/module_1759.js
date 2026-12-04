// Module ID: 1759
// Function ID: 1760
// Dependencies: [1715, 1722]
// Exports: createSynchronizable

// Module 1759
import WorkletsModule2 from "WorkletsModule" /* 1715 */;

let tmp3;
const registerCustomSerializable = tmp3(1722);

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
