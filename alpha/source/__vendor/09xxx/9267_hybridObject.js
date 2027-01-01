// Module ID: 9267
// Function ID: 9268
// Name: hybridObject
// Dependencies: [5442]

// Module 9267 (hybridObject)
import _mod5442 from "module_5442" /* 5442 */;

const NitroModules = _mod5442.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5442.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5442.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5442.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
