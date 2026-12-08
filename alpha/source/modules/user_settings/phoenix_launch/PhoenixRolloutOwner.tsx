// Module ID: 20327
// Function ID: 20328
// Name: PhoenixRolloutOwner
// Dependencies: [13322, 2]
// Exports: hasRolloutOwnerLeft

// Module 20327 (PhoenixRolloutOwner)
import MultiAccountStore from "MultiAccountStore" /* 13322 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixRolloutOwner.tsx");

export function hasRolloutOwnerLeft(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  const users = MultiAccountStore.getUsers();
  let someResult = users.some((id) => id.id === closure_1);
  const obj = MultiAccountStore;
  if (someResult) {
    const validUsers = obj.getValidUsers();
    someResult = !validUsers.some((id) => id.id === closure_0);
  }
  return someResult;
}
