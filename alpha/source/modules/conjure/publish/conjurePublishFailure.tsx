// Module ID: 11047
// Function ID: 11048
// Name: conjurePublishFailure
// Dependencies: [1114, 4499, 11048, 2]
// Exports: showConjurePublishFailure

// Module 11047 (conjurePublishFailure)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjurePublishBlockedReason from "conjurePublishBlockedReason" /* 11048 */;
import size from "module_2" /* 2 */;

class ConjurePublishWorkerError extends Error {
}
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishFailure.tsx");

export { ConjurePublishWorkerError };
export function showConjurePublishFailure(c5, message) {
  if (message instanceof Error) {
    message = message.message;
  } else {
    const intl = intl2.intl;
    message = intl.string(_modDef4499.gMWZeG);
  }
  if (message instanceof ConjurePublishWorkerError) {
    if (message.length > 60) {
      const obj = { body: message };
      c5.showPublishBlocked(conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_FAILED, obj);
    }
  }
  c5.showError(message);
}
