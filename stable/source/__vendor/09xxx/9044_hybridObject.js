// Module ID: 9044
// Function ID: 9045
// Name: hybridObject
// Dependencies: [5173]

// Module 9044 (hybridObject)
import _mod5173 from "module_5173" /* 5173 */;

const NitroModules = _mod5173.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5173.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5173.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5173.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
