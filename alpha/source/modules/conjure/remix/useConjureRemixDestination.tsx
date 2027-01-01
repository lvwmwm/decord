// Module ID: 11023
// Function ID: 11024
// Name: useConjureRemixDestination
// Dependencies: [32, 19, 5262, 5330, 6263, 504, 1456, 7906, 11024, 2]
// Exports: default

// Module 11023 (useConjureRemixDestination)
import ConjureUtils from "ConjureUtils" /* 7906 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import SortedGuildStore from "SortedGuildStore" /* 6263 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const library = "library";
let result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixDestination.tsx");

export default function useConjureRemixDestination(install_scope, arg1, arg2) {
  let closure_0;
  let first;
  let result;
  let tmp10;
  let tmp3;
  _require = arg2;
  [first, tmp3] = react.useState(null);
  let tmp4 = _require;
  let tmp6 = require("get initialized");
  let items = [SortedGuildStore, GuildStore, PermissionStore, ];
  const useStateFromStoresArray = tmp6.useStateFromStoresArray;
  items[3] = require("ApexExperiment").ApexExperimentStore;
  const items1 = [arg2];
  const stateFromStoresArray = useStateFromStoresArray(items, () => {
    const items = [];
    const flattenedGuildIds = SortedGuildStore.getFlattenedGuildIds();
    const tmp2 = flattenedGuildIds[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let guild = GuildStore.getGuild(tmp3);
      let tmp6 = guild;
      let result = null != guild;
      if (result) {
        let obj = ConjureUtils;
        result = obj.canStartConjureProject(tmp6, closure_0);
      }
      if (result) {
        let arr = items.push(tmp6);
      }
      continue;
    }
    return items;
  }, items1);
  let tmp7 = null;
  const tmp5 = first;
  if (null != first) {
    let tmp8 = library;
    tmp7 = null;
    if (first !== library) {
      let found = stateFromStoresArray.find((id) => id.id === first);
      if (found == null) {
        found = null;
      }
      tmp7 = found;
    }
  }
  if ("guild" === install_scope.install_scope) {
    let tmp11 = null;
    if (0 === stateFromStoresArray.length) {
      tmp11 = library;
    }
    tmp10 = tmp11;
  } else {
    tmp10 = library;
  }
  let tmp13 = library;
  let tmp12 = library;
  if (first !== library) {
    let id;
    if (tmp7 != null) {
      id = tmp7.id;
    }
    if (id == null) {
      id = tmp10;
    }
    tmp13 = id;
  }
  let tmp15 = null;
  if (null != tmp13) {
    tmp15 = null;
    if (tmp13 !== tmp12) {
      tmp15 = tmp7;
    }
  }
  let id1;
  if (tmp15 != null) {
    id1 = tmp15.id;
  }
  if (id1 == null) {
    id1 = null;
  }
  let obj = { guilds: stateFromStoresArray, destination: tmp13, destinationGuild: tmp15, changesType: result, setDestination: tmp3 };
  result = null != tmp13;
  if (result) {
    const tmp4Result = tmp4(tmp5[8]);
    result = tmp4Result.conjureCopyChangesType(install_scope, id1);
  }
  return obj;
};
export const CONJURE_REMIX_LIBRARY = "library";
