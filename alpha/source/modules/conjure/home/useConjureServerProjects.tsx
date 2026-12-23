// Module ID: 19849
// Function ID: 19850
// Name: useConjureServerProjects
// Dependencies: [5552, 1114, 4499, 15024, 5554, 504, 2]
// Exports: conjureHomeYourProjectsTitle, default

// Module 19849 (useConjureServerProjects)
import intl4 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureServerProject from "conjureServerProject" /* 5554 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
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
export function conjureHomeYourProjectsTitle(guildId, name) {
  let stringResult;
  if (null == guildId) {
    const intl3 = intl4.intl;
    stringResult = intl3.string(_modDef4499.w9wAEy);
  } else {
    if (null != name) {
      if ("" !== name) {
        const intl2 = intl4.intl;
        const obj = { server: name };
        stringResult = intl2.formatToPlainString(_modDef4499["VwhCK/"], obj);
      }
    }
    const intl = intl4.intl;
    stringResult = intl.string(_modDef4499.edgGBJ);
  }
  return stringResult;
}
