// Module ID: 10785
// Function ID: 10786
// Name: conjurePublishApprovalPrompt
// Dependencies: [10784, 10786, 10787, 5899, 2]
// Exports: promptPublishApproval

// Module 10785 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 5899 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 10786 */;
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
      PUBLISH_APPROVAL_REQUIRED = tmp(10787).ConjurePublishBlockedReason.PUBLISH_ENROLL_APPROVAL_REQUIRED;
    } else {
      PUBLISH_APPROVAL_REQUIRED = tmp(10787).ConjurePublishBlockedReason.PUBLISH_APPROVAL_REQUIRED;
    }
    tmp4(PUBLISH_APPROVAL_REQUIRED, undefined, () => {
      const obj = LinkingDefault;
      obj.openURL(approval_url);
    });
  }
}
