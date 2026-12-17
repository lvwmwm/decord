// Module ID: 1758
// Function ID: 1759
// Dependencies: [1725, 1726]
// Exports: callMicrotasks

// Module 1758
import registerCustomSerializable from "registerCustomSerializable" /* 1725 */;
import serializableMappingFlag from "serializableMappingFlag" /* 1726 */;

let tmp2;
const items = [{ code: "(function callMicrotasks_Pnpm_deprecatedTs1(){})" }];
[tmp2] = items;
function callMicrotasks() {

}
callMicrotasks.__workletHash = 2444743836321;
callMicrotasks.__initData = tmp2;

export const makeShareable = registerCustomSerializable.makeShareable;
export const makeShareableCloneOnUIRecursive = registerCustomSerializable.makeShareableCloneOnUIRecursive;
export const makeShareableCloneRecursive = registerCustomSerializable.createSerializable;
export const isShareableRef = registerCustomSerializable.isSerializableRef;
export const shareableMappingCache = serializableMappingFlag.serializableMappingCache;
export { callMicrotasks };
