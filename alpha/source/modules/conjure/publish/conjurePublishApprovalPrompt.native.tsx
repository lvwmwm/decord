// Module ID: 10799
// Function ID: 10800
// Name: conjurePublishApprovalPrompt
// Dependencies: [10798, 10800, 10801, 5913, 2]
// Exports: promptPublishApproval

// Module 10799 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 5913 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 10800 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx");

export function promptPublishApproval(approval_url) {
  _require = approval_url;
  let str = "publish";
  if (approval_url.includes("/enroll/")) {
    str = "enroll";
  }
  let obj = require("conjurePublishApproval");
  if (obj.validPublishApproval(approval_url, str)) {
    let PUBLISH_APPROVAL_REQUIRED;
    const tmp4 = ConjurePublishBlockedSheetDefault;
    if ("enroll" === str) {
      PUBLISH_APPROVAL_REQUIRED = tmp(10801).ConjurePublishBlockedReason.PUBLISH_ENROLL_APPROVAL_REQUIRED;
    } else {
      PUBLISH_APPROVAL_REQUIRED = tmp(10801).ConjurePublishBlockedReason.PUBLISH_APPROVAL_REQUIRED;
    }
    tmp4(PUBLISH_APPROVAL_REQUIRED, undefined, () => {
      const obj = LinkingDefault;
      obj.openURL(approval_url);
    });
  }
}
