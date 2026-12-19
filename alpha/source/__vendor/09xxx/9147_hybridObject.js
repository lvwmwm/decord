// Module ID: 9147
// Function ID: 9148
// Name: hybridObject
// Dependencies: [5343]

// Module 9147 (hybridObject)
import _mod5343 from "module_5343" /* 5343 */;

const NitroModules = _mod5343.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5343.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5343.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5343.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
