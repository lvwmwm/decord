// Module ID: 1761
// Function ID: 1762
// Dependencies: [1717, 1724]
// Exports: createSynchronizable

// Module 1761
import WorkletsModule2 from "WorkletsModule" /* 1717 */;

let tmp3;
const registerCustomSerializable = tmp3(1724);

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
