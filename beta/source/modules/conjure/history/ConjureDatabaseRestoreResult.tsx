// Module ID: 18593
// Function ID: 18594
// Name: databaseRestoreResultFromStatus
// Dependencies: [2]
// Exports: databaseRestoreResultFromStatus

// Module 18593 (databaseRestoreResultFromStatus)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/history/ConjureDatabaseRestoreResult.tsx");

export function databaseRestoreResultFromStatus(status, message) {
  let obj;
  if (202 === status) {
    obj = { ok: false, code: "unconfirmed", message };
    const obj2 = { ok: false, code: "unconfirmed", message };
  } else {
    if (status >= 200) {
      if (status < 300) {
        obj = { ok: true };
      }
    }
    let str = "failed";
    if (410 === status) {
      str = "expired";
    }
    obj = { ok: false, code: str, message };
  }
  return obj;
}
