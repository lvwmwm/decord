// Module ID: 15080
// Function ID: 15081
// Name: useFriendsSinceDate
// Dependencies: [2198, 5241, 1071, 563, 7758, 2]
// Exports: useFriendsSinceDate

// Module 15080 (useFriendsSinceDate)
import Constants from "Constants" /* 1071 */;
import LocaleStore from "LocaleStore" /* 2198 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const RelationshipTypes = Constants.RelationshipTypes;
const result = size.fileFinishedImporting("modules/user_profile/hooks/useFriendsSinceDate.tsx");

export function useFriendsSinceDate(userId) {
  let locale;
  _require = userId;
  let obj = require("useStateFromStores");
  const items = [LocaleStore];
  const stateFromStores = obj.useStateFromStores(items, () => locale.locale);
  const items1 = [RelationshipStore];
  const items2 = [userId];
  const obj2 = require("useStateFromStores");
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let since = null;
    const obj = RelationshipStore;
    const tmp = userId;
    if (RelationshipStore.getRelationshipType(userId) === RelationshipTypes.FRIEND) {
      since = obj.getSince(tmp);
    }
    return since;
  }, items2);
  const obj3 = require("ConnectionsUtils");
  return obj3.getCreatedAtDate(stateFromStores1, stateFromStores);
}
