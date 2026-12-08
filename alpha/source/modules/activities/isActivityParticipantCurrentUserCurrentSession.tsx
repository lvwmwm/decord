// Module ID: 15894
// Function ID: 15895
// Name: isActivityParticipantCurrentUserCurrentSession
// Dependencies: [502, 2]
// Exports: isActivityParticipantCurrentUserCurrentSession

// Module 15894 (isActivityParticipantCurrentUserCurrentSession)
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/isActivityParticipantCurrentUserCurrentSession.tsx");

export function isActivityParticipantCurrentUserCurrentSession(userId) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = AuthenticationStore;
  }
  const id = obj.getId();
  let tmp3 = userId.userId === id;
  if (tmp3) {
    tmp3 = null == userId.sessionId || undefined === userId.sessionId || userId.sessionId === tmp2;
  }
  return tmp3;
}
