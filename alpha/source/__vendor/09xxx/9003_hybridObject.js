// Module ID: 9003
// Function ID: 9004
// Name: hybridObject
// Dependencies: [5261]

// Module 9003 (hybridObject)
import _mod5261 from "module_5261" /* 5261 */;

const NitroModules = _mod5261.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5261.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5261.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5261.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
