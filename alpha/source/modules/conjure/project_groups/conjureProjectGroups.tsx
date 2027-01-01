// Module ID: 11556
// Function ID: 11557
// Name: conjureProjectGroups
// Dependencies: [32, 11552, 5554, 2]
// Exports: groupConjureProjects

// Module 11556 (conjureProjectGroups)
import conjureServerProject from "conjureServerProject" /* 5554 */;
import conjureHomeProjectOrder from "conjureHomeProjectOrder" /* 11552 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map1;

let result = size.fileFinishedImporting("modules/conjure/project_groups/conjureProjectGroups.tsx");

export function groupConjureProjects(arg0, stateFromStoresArray1, stateFromStores, arg3, map2) {
  let tmp26;
  let tmp27;
  let closure_0 = stateFromStoresArray1;
  let conjureProjectRecordActivityAt = arg3;
  if (arg3 === undefined) {
    const tmp = require;
    const tmp2 = dependencyMap;
    conjureProjectRecordActivityAt = conjureHomeProjectOrder.conjureProjectRecordActivityAt;
  }
  map2 = undefined;
  const personal = [];
  const collaborating = [];
  map = new Map();
  map1 = new Map(stateFromStoresArray1.map((item, index) => {
    const items = [item, index];
    return items;
  }));
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  const tmp3 = map;
  while (iter !== undefined) {
    let tmp6 = nextResult;
    let obj2 = conjureServerProject;
    let result = obj2.conjureServerProjectGuildId(nextResult);
    let tmp10 = result;
    if (null != result) {
      let value = map.get(tmp10);
      let arr4 = value;
      if (null != value) {
        let arr = arr4.push(tmp6);
      } else {
        let items2 = [tmp6];
        let result1 = map.set(tmp10, items2);
      }
    } else {
      let arr3 = collaborating;
      if (tmp6.owner_user_id === stateFromStores) {
        arr3 = personal;
      }
      let arr2 = arr3.push(tmp6);
    }
    continue;
  }
  map2 = new Map();
  const tmp22 = tmp3[Symbol.iterator]();
  while (tmp22 !== undefined) {
    let tmp25 = _slicedToArray(tmp23, 2);
    [tmp26, tmp27] = tmp25;
    let num;
    if (map2 != null) {
      num = map2.get(tmp26);
    }
    if (num == null) {
      num = 0;
    }
    let tmp29 = num;
    for (const item10091 of tmp27) {
      let result2 = conjureProjectRecordActivityAt(item10091);
      if (result2 > tmp29) {
        tmp29 = result2;
      }
      continue;
    }
    let result3 = map2.set(tmp26, tmp29);
    continue;
  }
  const arr5 = Array.from(map, (arg0) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = arg0;
    return { guildId, projects };
  });
  const sorted = arr5.sort((guildId, guildId2) => {
    let num = map2.get(guildId2.guildId);
    const obj = map2;
    if (num == null) {
      num = 0;
    }
    let num2 = obj.get(guildId.guildId);
    if (num2 == null) {
      num2 = 0;
    }
    let diff = num - num2;
    if (0 === diff) {
      let length = map1.get(guildId.guildId);
      const obj2 = map1;
      if (length == null) {
        length = closure_0.length;
      }
      let length2 = obj2.get(guildId2.guildId);
      if (length2 == null) {
        length2 = closure_0.length;
      }
      diff = length - length2;
    }
    return diff;
  });
  return { personal, collaborating, servers: arr5 };
}
