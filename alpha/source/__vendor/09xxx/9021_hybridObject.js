// Module ID: 9021
// Function ID: 9022
// Name: hybridObject
// Dependencies: [5290]

// Module 9021 (hybridObject)
import _mod5290 from "module_5290" /* 5290 */;

const NitroModules = _mod5290.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5290.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5290.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5290.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
