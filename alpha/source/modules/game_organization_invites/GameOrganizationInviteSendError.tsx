// Module ID: 12683
// Function ID: 12684
// Name: GameOrganizationInviteSendError
// Dependencies: [2]

// Module 12683 (GameOrganizationInviteSendError)
import size from "module_2" /* 2 */;

class GameOrganizationInviteSendError extends Error {
  constructor(step, cause) {
    let body;
    let status;
    const tmp2 = new tmp("Failed to send game organization invite at step " + step, new.target, this, tmp, step);
    let obj = cause;
    if (cause == null) {
      obj = {};
    }
    ({ status, body } = obj);
    tmp2.step = step;
    let tmp3;
    if (typeof status === "number") {
      tmp3 = status;
    }
    tmp2.statusCode = tmp3;
    let code;
    if (body != null) {
      code = body.code;
    }
    let code1;
    if (typeof code === "number") {
      code1 = body.code;
    }
    tmp2.errorCode = code1;
    tmp2.cause = cause;
    return tmp2;
  }
}
const result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteSendError.tsx");

export default GameOrganizationInviteSendError;
