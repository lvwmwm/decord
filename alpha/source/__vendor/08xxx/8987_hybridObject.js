// Module ID: 8987
// Function ID: 8988
// Name: hybridObject
// Dependencies: [5116]

// Module 8987 (hybridObject)
import _mod5116 from "module_5116" /* 5116 */;

const NitroModules = _mod5116.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5116.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5116.NitroModules;
const boxResult = NitroModules3.box(hybridObject);
const NitroModules4 = _mod5116.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = boxResult;
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");
