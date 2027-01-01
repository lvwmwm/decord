// Module ID: 11029
// Function ID: 11030
// Name: conjureCopyDefaultName
// Dependencies: [1114, 4499, 5553, 2]
// Exports: default, hasConjureCopyNameCollision

// Module 11029 (conjureCopyDefaultName)
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const re3 = /[\uD800-\uDBFF]$/;
const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyDefaultName.tsx");

export default function conjureCopyDefaultName(str) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const trimmed = str.trim();
  if (flag) {
    const _Math = Math;
    const MAX_PROJECT_NAME_LENGTH2 = ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH;
    const intl = intl3.intl;
    const maxResult = max(0, MAX_PROJECT_NAME_LENGTH2 - intl.formatToPlainString(_modDef4499.F6fHag, { projectName: "" }).length);
    let trimEndResult = trimmed;
    const tmp6 = require;
    const tmp8 = importDefault;
    if (trimmed.length > maxResult) {
      const str3 = trimmed.slice(0, maxResult);
      const replaced = str3.replace(re3, "");
      trimEndResult = replaced.trimEnd();
    }
    const intl2 = tmp6(1114).intl;
    const obj = { projectName: trimEndResult };
    return intl2.formatToPlainString(tmp8(4499).F6fHag, obj);
  } else {
    const MAX_PROJECT_NAME_LENGTH = ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH;
    let trimEndResult1 = trimmed;
    if (trimmed.length > MAX_PROJECT_NAME_LENGTH) {
      str = trimmed.slice(0, MAX_PROJECT_NAME_LENGTH);
      const replaced1 = str.replace(re3, "");
      trimEndResult1 = replaced1.trimEnd();
    }
    return trimEndResult1;
  }
};
export function hasConjureCopyNameCollision(project, id, ownedProjects, sharedProjects) {
  let closure_0 = id;
  let items = sharedProjects;
  if (sharedProjects === undefined) {
    items = [];
  }
  let str = project.name;
  let trimmed = str.trim();
  const toLocaleLowerCaseResult = trimmed.toLocaleLowerCase();
  let c1 = toLocaleLowerCaseResult;
  let tmp3 = "" !== toLocaleLowerCaseResult;
  if (tmp3) {
    let someResult = null != id && project.guild_id === id;
    if (!someResult) {
      let found;
      if (null != id) {
        const items1 = [];
        HermesBuiltin.arraySpread(items1, items, HermesBuiltin.arraySpread(items1, ownedProjects.filter((guild_id) => guild_id.guild_id === id), 0));
        found = items1;
      } else {
        found = ownedProjects.filter((guild_id) => null == guild_id.guild_id);
      }
      someResult = found.some((name) => {
        const str = name.name;
        const trimmed = str.trim();
        return trimmed.toLocaleLowerCase() === c1;
      });
    }
    tmp3 = someResult;
  }
  return tmp3;
}
