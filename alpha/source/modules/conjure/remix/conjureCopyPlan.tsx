// Module ID: 10964
// Function ID: 10965
// Name: conjureCopyPlan
// Dependencies: [7964, 10932, 10965, 2]
// Exports: conjureCopyKeepsUpdates, sendConjureCopyFirstMessage

// Module 10964 (conjureCopyPlan)
import ConjureConnectionStore from "ConjureConnectionStore" /* 7964 */;
import ConjureRemix from "ConjureRemix" /* 10932 */;
import startConjureScopeMigration from "startConjureScopeMigration" /* 10965 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyPlan.tsx");

export function conjureCopyKeepsUpdates(c0, c1, c4, c3) {
  let str = c3;
  if (c3 === undefined) {
    str = "";
  }
  let tmp = c4 && "" === str.trim();
  if (tmp) {
    const obj = ConjureRemix;
    tmp = !obj.conjureCopyChangesType(c0, c1);
  }
  return tmp;
}
export function sendConjureCopyFirstMessage(c0, projectId, c1, c3) {
  let str = c3;
  if (c3 === undefined) {
    str = "";
  }
  const trimmed = str.trim();
  const obj = ConjureRemix;
  if (obj.conjureCopyChangesType(c0, c1)) {
    let str3 = "removed";
    if (null != c1) {
      str3 = "added";
    }
    const sendConjureScopeMigrationMessage = startConjureScopeMigration.sendConjureScopeMigrationMessage;
    startConjureScopeMigration;
    const tmp2Result2 = startConjureScopeMigration;
    const result = sendConjureScopeMigrationMessage(projectId, tmp2Result2.conjureScopeMigrationMessage(str3, trimmed));
  } else if ("" !== trimmed) {
    sendUserMessage(projectId, trimmed);
  }
}
