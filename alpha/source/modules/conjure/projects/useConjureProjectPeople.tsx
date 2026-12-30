// Module ID: 12938
// Function ID: 12939
// Name: useConjureProjectPeople
// Dependencies: [19, 1392, 7981, 5553, 504, 12462, 2]
// Exports: useConjureProjectPeople

// Module 12938 (useConjureProjectPeople)
import conjureMessageAuthors from "conjureMessageAuthors" /* 12462 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import size from "module_2" /* 2 */;

let set;

const result = size.fileFinishedImporting("modules/conjure/projects/useConjureProjectPeople.tsx");

export function useConjureProjectPeople(project) {
  let stateFromStores;
  let id;
  if (project != null) {
    id = project.id;
  }
  let owner_user_id;
  if (project != null) {
    owner_user_id = project.owner_user_id;
  }
  let obj = id(owner_user_id[3]);
  const conjureOriginalOwnerId = obj.getConjureOriginalOwnerId(project);
  let obj2 = id(owner_user_id[4]);
  let items = [stateFromStores];
  const items1 = [id, owner_user_id];
  const stateFromStoresArray = obj2.useStateFromStoresArray(items, function() {
    if (null == id) {
      return [];
    } else {
      const messages = ConjureChatStore.getMessages(tmp);
      const _Set = Set;
      const self = this;
      const self2 = this;
      const flatMapResult = messages.flatMap((user_id) => {
        if (null != user_id.user_id) {
          if (user_id.user_id !== owner_user_id) {
            const items = [user_id.user_id];
          }
          return [];
        }
      });
      let items = [];
      set = new Set(flatMapResult.reverse());
      HermesBuiltin.arraySpread(items, set, 0);
      return items;
    }
  }, items1);
  const items2 = [owner_user_id, conjureOriginalOwnerId, stateFromStoresArray];
  const effect = conjureOriginalOwnerId.useEffect(() => {
    if (null != owner_user_id) {
      const obj = conjureMessageAuthors;
      const messageAuthor = obj.requestMessageAuthor(tmp);
    }
    if (null != conjureOriginalOwnerId) {
      const obj2 = conjureMessageAuthors;
      const messageAuthor1 = obj2.requestMessageAuthor(tmp5);
    }
    const item = stateFromStoresArray.forEach(conjureMessageAuthors.requestMessageAuthor);
  }, items2);
  const items3 = [stateFromStoresArray];
  const items4 = [owner_user_id];
  const obj3 = id(owner_user_id[4]);
  stateFromStores = obj3.useStateFromStores(items3, () => {
    let user = null;
    if (null != owner_user_id) {
      user = UserStore.getUser(tmp);
    }
    return user;
  }, items4);
  const items5 = [stateFromStoresArray];
  const items6 = [conjureOriginalOwnerId];
  const obj4 = id(owner_user_id[4]);
  const stateFromStores1 = obj4.useStateFromStores(items5, () => {
    let user = null;
    if (null != conjureOriginalOwnerId) {
      user = UserStore.getUser(tmp);
    }
    return user;
  }, items6);
  const items7 = [stateFromStoresArray];
  const items8 = [stateFromStoresArray];
  const obj5 = id(owner_user_id[4]);
  const stateFromStoresArray1 = obj5.useStateFromStoresArray(items7, () => {
    let user;
    const mapped = stateFromStoresArray.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  }, items8);
  const items9 = [stateFromStores, stateFromStores1, stateFromStoresArray1];
  return conjureOriginalOwnerId.useMemo(() => {
    let tmp2;
    let tmp = stateFromStores;
    if (stateFromStores == null) {
      tmp = null;
    }
    const obj = { creator: tmp, originalCreator: tmp2, collaborators: stateFromStoresArray1 };
    tmp2 = stateFromStores1;
    if (stateFromStores1 == null) {
      tmp2 = null;
    }
    return obj;
  }, items9);
}
