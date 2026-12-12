// Module ID: 10853
// Function ID: 10854
// Name: conjurePublishApproval
// Dependencies: [10854, 2]
// Exports: publishApprovalKind, validPublishApproval

// Module 10853 (conjurePublishApproval)
import conjurePublishBlockedReason from "conjurePublishBlockedReason" /* 10854 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;

const obj = { enroll: "enroll", publish: "publish", link: "link-app" };
let closure_1 = Object.keys(obj);
const obj2 = { enroll: conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_ENROLL_APPROVAL_REQUIRED, publish: conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_APPROVAL_REQUIRED, link: conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_LINK_APPROVAL_REQUIRED };
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApproval.tsx");

export const PUBLISH_APPROVAL_BLOCKED_REASONS = obj2;
export function validPublishApproval(approval_url, approval_kind) {
  let callResult = typeof approval_kind === "string";
  if (typeof approval_kind === "string") {
    const _Object = Object;
    hasOwnProperty = Object.prototype.hasOwnProperty;
    callResult = hasOwnProperty.call(obj, approval_kind);
  }
  if (callResult) {
    callResult = typeof approval_url === "string";
  }
  if (callResult) {
    const _RegExp = RegExp;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const regExp = new RegExp("^https://[a-z0-9.-]+/" + obj[approval_kind] + "/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$");
    callResult = regExp.test(approval_url);
  }
  return callResult;
}
export function publishApprovalKind(approval_url) {
  let str = closure_1.find((item) => approval_url.includes("/" + obj[item] + "/"));
  if (str == null) {
    str = "publish";
  }
  return str;
}
