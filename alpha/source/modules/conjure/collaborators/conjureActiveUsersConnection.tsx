// Module ID: 15690
// Function ID: 15691
// Name: conjureActiveUsersConnection
// Dependencies: [572, 2]

// Module 15690 (conjureActiveUsersConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let obj = {
  active_users(userIds, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_ACTIVE_USERS_SET", projectId, userIds: userIds.user_ids };
    obj.dispatch(obj2);
  }
};
const result = size.fileFinishedImporting("modules/conjure/collaborators/conjureActiveUsersConnection.tsx");

export const activeUsersFrameHandlers = obj;
