// Module ID: 19040
// Function ID: 19041
// Name: useConjureManagedCopy
// Dependencies: [7772, 504, 2]
// Exports: default, useConjureCopyLastSync, useConjureDownstreamUpdates, useIsConjureManagedCopy

// Module 19040 (useConjureManagedCopy)
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 7772 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f117983 = () => {
  let copy = null;
  if (null != id) {
    copy = ConjureManagedCopyStore.getCopy(tmp);
  }
  return copy;
};
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureManagedCopy.tsx");

export default function useConjureManagedCopy(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjureManagedCopyStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, f117983, items1);
};
export function useIsConjureManagedCopy(id) {
  _require = id;
  const items = [ConjureManagedCopyStore];
  const items1 = [id];
  const obj = require("get initialized");
  return null != obj.useStateFromStores(items, f117983, items1);
}
export function useConjureCopyLastSync(projectId) {
  _require = projectId;
  const items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ConjureManagedCopyStore.getLastSync(projectId), items1);
}
export function useConjureDownstreamUpdates(projectId) {
  _require = projectId;
  const items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ConjureManagedCopyStore.getDownstreamUpdates(projectId), items1);
}
