// Module ID: 5336
// Function ID: 5337
// Name: ThreadActionUtils
// Dependencies: [502, 2]
// Exports: doesThreadMembersActionAffectMe

// Module 5336 (ThreadActionUtils)
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/ThreadActionUtils.tsx");

export function doesThreadMembersActionAffectMe(removedMemberIds) {
  const id = AuthenticationStore.getId();
  let tmp2 = null != id;
  if (tmp2) {
    removedMemberIds = removedMemberIds.removedMemberIds;
    let hasItem;
    if (removedMemberIds != null) {
      hasItem = removedMemberIds.includes(id);
    }
    let tmp5 = hasItem;
    if (!tmp5) {
      const addedMembers = removedMemberIds.addedMembers;
      let someResult;
      if (addedMembers != null) {
        someResult = addedMembers.some((userId) => userId.userId === id);
      }
      tmp5 = someResult;
    }
    tmp2 = tmp5;
  }
  return tmp2;
}
