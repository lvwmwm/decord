// Module ID: 1758
// Function ID: 1759
// Dependencies: [1714, 1721]
// Exports: createSynchronizable

// Module 1758
import WorkletsModule2 from "WorkletsModule" /* 1714 */;

let tmp3;
const registerCustomSerializable = tmp3(1721);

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
