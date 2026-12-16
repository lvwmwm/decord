// Module ID: 8997
// Function ID: 8998
// Name: hybridObject
// Dependencies: [5260]

// Module 8997 (hybridObject)
import _mod5260 from "module_5260" /* 5260 */;

const NitroModules = _mod5260.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5260.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5260.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5260.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
