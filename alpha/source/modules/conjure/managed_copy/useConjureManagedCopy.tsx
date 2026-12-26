// Module ID: 11137
// Function ID: 11138
// Name: useConjureManagedCopy
// Dependencies: [8047, 504, 2]
// Exports: default, useConjureCopyLastSync, useConjureDownstreamUpdates, useIsConjureManagedCopy

// Module 11137 (useConjureManagedCopy)
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8047 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f102550 = () => {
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
  return obj.useStateFromStores(items, f102550, items1);
};
export function useIsConjureManagedCopy(id) {
  _require = id;
  const items = [ConjureManagedCopyStore];
  const items1 = [id];
  const obj = require("get initialized");
  return null != obj.useStateFromStores(items, f102550, items1);
}
export function useConjureCopyLastSync(projectId) {
  let items2;
  let items3;
  let items4;
  let items5;
  let obj3;
  let obj4;
  _require = projectId;
  const items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => ConjureManagedCopyStore.getLastSync(projectId), items1);
  const obj2 = { lastSync: stateFromStores, checking: obj3.useStateFromStores(items2, () => ConjureManagedCopyStore.isCheckingSync(projectId), items3), manualCheckedAtMs: obj4.useStateFromStores(items4, () => ConjureManagedCopyStore.getManualCheckedAtMs(projectId), items5), manualPublish: tmp3 };
  items2 = [ConjureManagedCopyStore];
  items3 = [projectId];
  items4 = [ConjureManagedCopyStore];
  items5 = [projectId];
  obj3 = require("get initialized");
  let status;
  obj4 = require("get initialized");
  if (stateFromStores != null) {
    status = stateFromStores.status;
  }
  return obj2;
}
export function useConjureDownstreamUpdates(projectId) {
  _require = projectId;
  const items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ConjureManagedCopyStore.getDownstreamUpdates(projectId), items1);
}
