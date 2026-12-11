// Module ID: 15142
// Function ID: 15143
// Name: useConjureProjectPeople
// Dependencies: [19, 1389, 7806, 504, 11913, 2]
// Exports: useConjureProjectPeople

// Module 15142 (useConjureProjectPeople)
import conjureMessageAuthors from "conjureMessageAuthors" /* 11913 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureChatStore from "ConjureChatStore" /* 7806 */;
import size from "module_2" /* 2 */;

let set;

const result = size.fileFinishedImporting("modules/conjure/projects/useConjureProjectPeople.tsx");

export function useConjureProjectPeople(project) {
  let stateFromStores;
  let stateFromStoresArray1;
  let id;
  if (project != null) {
    id = project.id;
  }
  let owner_user_id;
  if (project != null) {
    owner_user_id = project.owner_user_id;
  }
  let obj = id(owner_user_id[3]);
  let items = [stateFromStoresArray1];
  const items1 = [id, owner_user_id];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, function() {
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
  const items2 = [owner_user_id, stateFromStoresArray];
  const effect = stateFromStoresArray.useEffect(() => {
    if (null != owner_user_id) {
      const obj = conjureMessageAuthors;
      const messageAuthor = obj.requestMessageAuthor(tmp);
      const item = stateFromStoresArray.forEach(conjureMessageAuthors.requestMessageAuthor);
    }
  }, items2);
  const items3 = [stateFromStores];
  const items4 = [owner_user_id];
  const obj2 = id(owner_user_id[3]);
  stateFromStores = obj2.useStateFromStores(items3, () => {
    let user = null;
    if (null != owner_user_id) {
      user = UserStore.getUser(tmp);
    }
    return user;
  }, items4);
  const items5 = [stateFromStores];
  const items6 = [stateFromStoresArray];
  const obj3 = id(owner_user_id[3]);
  stateFromStoresArray1 = obj3.useStateFromStoresArray(items5, () => {
    let user;
    const mapped = stateFromStoresArray.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  }, items6);
  const items7 = [stateFromStores, stateFromStoresArray1];
  return stateFromStoresArray.useMemo(() => {
    let tmp = stateFromStores;
    if (stateFromStores == null) {
      tmp = null;
    }
    return { creator: tmp, collaborators: stateFromStoresArray1 };
  }, items7);
}
