// Module ID: 9066
// Function ID: 9067
// Name: hybridObject
// Dependencies: [5313]

// Module 9066 (hybridObject)
import _mod5313 from "module_5313" /* 5313 */;

const NitroModules = _mod5313.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5313.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5313.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5313.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
