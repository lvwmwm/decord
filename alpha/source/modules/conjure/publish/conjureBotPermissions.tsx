// Module ID: 7915
// Function ID: 7916
// Name: conjureBotPermissions
// Dependencies: [1071, 1083, 7916, 2]
// Exports: approvesConjureProjectPermissions, conjureBotPermissionEntries, conjureBotPermissionNames, conjureBotPermissionsWithin, conjureBotPermissionsWithout, conjurePendingBotPermissions

// Module 7915 (conjureBotPermissions)
import Constants from "Constants" /* 1071 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import permissions from "permissions" /* 7916 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, map, set;

const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/conjure/publish/conjureBotPermissions.tsx");

export function approvesConjureProjectPermissions(integrationStatus) {
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.pending_bot_permissions;
  }
  return null != prop;
}
export function conjurePendingBotPermissions(integrationStatus) {
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.pending_bot_permissions;
  }
  let tmp2 = null;
  if (null != prop) {
    tmp2 = null;
    if ("0" !== prop) {
      tmp2 = prop;
    }
  }
  return tmp2;
}
export function conjureBotPermissionsWithin(result, turnedOffBotPermissions) {
  const filter = BigFlagUtilsAll.filter;
  BigFlagUtilsAll;
  const deserializer = BigFlagUtilsAll;
  const deserializeResult = deserializer.deserialize(result);
  const deserializer2 = BigFlagUtilsAll;
  const str = filter(deserializeResult, deserializer2.deserialize(turnedOffBotPermissions));
  let str1 = null;
  const obj = BigFlagUtilsAll;
  if (!obj.equals(str, BigFlagUtilsAll.EMPTY_FLAG)) {
    str1 = str.toString();
  }
  return str1;
}
export function conjureBotPermissionsWithout(removedBotPermissions, pendingBotPermissions) {
  let str = pendingBotPermissions;
  const remove = BigFlagUtilsAll.remove;
  BigFlagUtilsAll;
  const deserializer = BigFlagUtilsAll;
  const deserializeResult = deserializer.deserialize(removedBotPermissions);
  const deserialize = BigFlagUtilsAll.deserialize;
  BigFlagUtilsAll;
  if (pendingBotPermissions == null) {
    str = "0";
  }
  const str2 = remove(deserializeResult, deserialize(str));
  let str1 = null;
  const tmpResult = BigFlagUtilsAll;
  if (!tmpResult.equals(str2, BigFlagUtilsAll.EMPTY_FLAG)) {
    str1 = str2.toString();
  }
  return str1;
}
export function conjureBotPermissionEntries(arg0) {
  const deserializer = BigFlagUtilsAll;
  const deserializeResult = deserializer.deserialize(arg0);
  map = new Map();
  const values = Object.values(Permissions);
  for (const item10023 of values) {
    let str = item10023;
    let obj = BigFlagUtilsAll;
    if (obj.has(deserializeResult, item10023)) {
      set = map.set;
      let str1 = str.toString();
      let obj2 = permissions;
      let result = set(str1, obj2.getPermissionName(str));
    }
    continue;
  }
  const items = [...map];
  return items.map((item) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = item;
    return { permission, name };
  });
}
export function conjureBotPermissionNames(allowableBotPermissions) {
  let closure_0;
  const deserializer = BigFlagUtilsAll;
  _require = deserializer.deserialize(allowableBotPermissions);
  const values = Object.values(Permissions);
  const found = values.filter((item) => {
    const obj = BigFlagUtilsAll;
    return obj.has(closure_0, item);
  });
  const items = [...new Set(found.map(require("permissions").getPermissionName))];
  new Set(found.map(require("permissions").getPermissionName));
  return items;
}
