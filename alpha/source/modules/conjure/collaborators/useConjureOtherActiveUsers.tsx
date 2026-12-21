// Module ID: 19470
// Function ID: 19471
// Name: useConjureOtherActiveUsers
// Dependencies: [19, 1391, 7941, 504, 12244, 2]
// Exports: default

// Module 19470 (useConjureOtherActiveUsers)
import conjureMessageAuthors from "conjureMessageAuthors" /* 12244 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1391 */;
import ConjureActiveUsersStore from "ConjureActiveUsersStore" /* 7941 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser;

const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureOtherActiveUsers.tsx");

export default function useConjureOtherActiveUsers(arg0) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureActiveUsersStore];
  const items1 = [arg0];
  stateFromStores = obj.useStateFromStores(items, () => ConjureActiveUsersStore.getActiveUserIds(closure_0), items1);
  const items2 = [UserStore];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items3 = [stateFromStores, stateFromStores1];
  const effect = stateFromStores1.useEffect(() => {
    for (const item10006 of stateFromStores) {
      if (item10006 !== stateFromStores1) {
        let obj = conjureMessageAuthors;
        let messageAuthor = obj.requestMessageAuthor(tmp);
      }
      continue;
    }
  }, items3);
  const items4 = [UserStore];
  const items5 = [stateFromStores, stateFromStores1];
  const obj3 = require("get initialized");
  return obj3.useStateFromStoresArray(items4, () => {
    let user;
    const found = stateFromStores.filter((item) => item !== stateFromStores1);
    const mapped = found.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  }, items5);
};
