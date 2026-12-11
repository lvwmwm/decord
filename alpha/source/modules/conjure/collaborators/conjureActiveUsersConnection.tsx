// Module ID: 7871
// Function ID: 7872
// Name: conjureActiveUsersConnection
// Dependencies: [572, 2]

// Module 7871 (conjureActiveUsersConnection)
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
