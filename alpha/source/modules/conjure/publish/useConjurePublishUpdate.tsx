// Module ID: 19683
// Function ID: 19684
// Name: useConjurePublishUpdate
// Dependencies: [8005, 19665, 19666, 504, 2]
// Exports: default, hasReviewableChanges, useConjurePublishHeaderVariant

// Module 19683 (useConjurePublishUpdate)
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f122101 = (group) => "cant_add" !== group.group;
const f122102 = () => null != ConjurePublishStatusStore.getPublishStatus(id);
function hasConjurePublishUpdate(publish, conjurePublishChanges, changed, arg3) {
  let tmp = null != publish && !publish.adds && "publishing" !== publish.state;
  if (tmp) {
    const status = publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp = true !== safetyHold;
  }
  if (tmp) {
    const listed = conjurePublishChanges.listed;
    let tmp4 = !listed;
    if (listed) {
      let tmp6 = !changed;
      if (tmp6) {
        const changes = conjurePublishChanges.changes;
        tmp6 = !(conjurePublishChanges.summaryItems.length > 0 || changes.some(f122101));
        const someResult = conjurePublishChanges.summaryItems.length > 0 || changes.some(f122101);
      }
      tmp4 = tmp6;
    }
    let tmp8 = !tmp4;
    if (tmp4) {
      let tmp10 = !("action_needed" !== publish.state || !publish.isUpdate);
      if (tmp10) {
        let awaitingApproval = publish.awaitingApproval;
        if (!awaitingApproval) {
          awaitingApproval = arg3 && !conjurePublishChanges.summaryLoading;
        }
        tmp10 = awaitingApproval;
      }
      tmp8 = tmp10;
    }
    tmp = tmp8;
  }
  return tmp;
}
const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishUpdate.tsx");

export default function useConjurePublishUpdate(projectId, publish) {
  _require = projectId;
  const obj = require("conjurePublishChanges");
  const conjurePublishChanges = obj.useConjurePublishChanges(projectId);
  const obj2 = require("useConjurePublishChannelNames");
  const changed = obj2.useConjurePublishChannelEditState(projectId).changed;
  const items = [ConjurePublishStatusStore];
  const items1 = [projectId];
  const obj3 = require("get initialized");
  return hasConjurePublishUpdate(publish, conjurePublishChanges, changed, obj3.useStateFromStores(items, f122102, items1));
};
export function hasReviewableChanges(conjurePublishChanges) {
  const changes = conjurePublishChanges.changes;
  const someResult = conjurePublishChanges.summaryItems.length > 0 || changes.some(f122101);
  return someResult;
}
export { hasConjurePublishUpdate };
export function useConjurePublishHeaderVariant(id, button) {
  const publish = button.publish;
  _require = id;
  const variant = button.variant;
  const obj = require("conjurePublishChanges");
  const conjurePublishChanges = obj.useConjurePublishChanges(id);
  const obj2 = require("useConjurePublishChannelNames");
  const changed = obj2.useConjurePublishChannelEditState(id).changed;
  const items = [ConjurePublishStatusStore];
  const items1 = [id];
  let str = "primary";
  const obj3 = require("get initialized");
  if (!hasConjurePublishUpdate(publish, conjurePublishChanges, changed, obj3.useStateFromStores(items, f122102, items1))) {
    let isUpdate;
    if (publish != null) {
      isUpdate = publish.isUpdate;
    }
    let str2 = "secondary";
    if (true !== isUpdate) {
      str2 = variant;
    }
    str = str2;
  }
  return str;
}
