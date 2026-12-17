// Module ID: 10935
// Function ID: 10936
// Name: conjurePublishApprovalPrompt
// Dependencies: [10933, 10936, 6034, 2]
// Exports: promptPublishApproval

// Module 10935 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 6034 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 10936 */;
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
    tmp6(tmp(10933).PUBLISH_APPROVAL_BLOCKED_REASONS[publishApprovalKindResult], c4, () => {
      const obj = LinkingDefault;
      obj.openURL(approval_url);
    });
  }
}
