// Module ID: 8995
// Function ID: 8996
// Name: hybridObject
// Dependencies: [5258]

// Module 8995 (hybridObject)
import _mod5258 from "module_5258" /* 5258 */;

const NitroModules = _mod5258.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5258.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5258.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5258.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
