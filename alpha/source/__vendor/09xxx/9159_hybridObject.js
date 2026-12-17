// Module ID: 9159
// Function ID: 9160
// Name: hybridObject
// Dependencies: [5386]

// Module 9159 (hybridObject)
import _mod5386 from "module_5386" /* 5386 */;

const NitroModules = _mod5386.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5386.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5386.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5386.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
