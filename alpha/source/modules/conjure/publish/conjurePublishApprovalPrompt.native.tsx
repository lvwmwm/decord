// Module ID: 11050
// Function ID: 11051
// Name: conjurePublishApprovalPrompt
// Dependencies: [11049, 11051, 6113, 2]
// Exports: promptPublishApproval

// Module 11050 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 6113 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 11051 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx");

export function promptPublishApproval(approval_url, c4) {
  _require = approval_url;
  let obj = require("conjurePublishApproval");
  const publishApprovalKindResult = obj.publishApprovalKind(approval_url);
  const obj2 = require("conjurePublishApproval");
  const tmp = _require;
  if (obj2.validPublishApproval(approval_url, publishApprovalKindResult)) {
    const tmp6 = ConjurePublishBlockedSheetDefault;
    tmp6(tmp(11049).PUBLISH_APPROVAL_BLOCKED_REASONS[publishApprovalKindResult], c4, () => {
      const obj = LinkingDefault;
      obj.openURL(approval_url);
    });
  }
}
