// Module ID: 19649
// Function ID: 19650
// Name: useConjureServerProjects
// Dependencies: [5489, 1114, 4451, 14718, 5491, 504, 2]
// Exports: conjureHomeYourProjectsTitle, default

// Module 19649 (useConjureServerProjects)
import intl4 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureServerProject from "conjureServerProject" /* 5491 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureServerProjects.tsx");

export default function useConjureServerProjects(arg0) {
  let closure_0;
  let items;
  let items1;
  let items2;
  let items3;
  let obj2;
  let obj3;
  let obj4;
  _require = arg0;
  let obj = {
    participating: obj2.useConjureProjectsByActivity(() => {
      let railProject;
      const obj = conjureServerProject;
      const conjureServerProjects = obj.getConjureServerProjects(closure_0);
      return conjureServerProjects.filter((item) => railProject.isRailProject(item));
    }, items),
    shared: obj3.useConjureProjectsByActivity(() => {
      let railProject;
      const obj = conjureServerProject;
      const conjureServerProjects = obj.getConjureServerProjects(closure_0);
      return conjureServerProjects.filter((item) => !railProject.isRailProject(item));
    }, items1),
    fetchState: obj4.useStateFromStores(items2, () => ConjureProjectStore.getGuildProjectsFetchState(closure_0), items3)
  };
  items = [arg0];
  items1 = [arg0];
  obj2 = require("useConjureHomeOwnProjects");
  items2 = [ConjureProjectStore];
  items3 = [arg0];
  obj3 = require("useConjureHomeOwnProjects");
  obj4 = require("get initialized");
  return obj;
};
export function conjureHomeYourProjectsTitle(guildId, stateFromStores) {
  let stringResult;
  if (null == guildId) {
    const intl3 = intl4.intl;
    stringResult = intl3.string(_modDef4451.w9wAEy);
  } else {
    if (null != stateFromStores) {
      if ("" !== stateFromStores) {
        const intl2 = intl4.intl;
        const obj = { server: stateFromStores };
        stringResult = intl2.formatToPlainString(_modDef4451["VwhCK/"], obj);
      }
    }
    const intl = intl4.intl;
    stringResult = intl.string(_modDef4451.edgGBJ);
  }
  return stringResult;
}
