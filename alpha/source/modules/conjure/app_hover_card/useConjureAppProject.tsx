// Module ID: 13900
// Function ID: 13901
// Name: useConjureAppProject
// Dependencies: [19, 5423, 5627, 7814, 504, 13901, 2]
// Exports: default

// Module 13900 (useConjureAppProject)
import ConjureActionCreators from "ConjureActionCreators" /* 7814 */;
import useConjureOpensExternalAppDefault from "useConjureOpensExternalApp" /* 13901 */;
import react from "react" /* 19 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5423 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

let closure_4;
let hasOwnProperty;
let ConjureProjectStore = ConjureProjectStore_mod;
({ canRemixProject: closure_4, isProjectOwner: hasOwnProperty } = ConjureProjectStore);
ConjureProjectStore = ConjureProjectStore_mod;
let result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppProject.tsx");

export default function useConjureAppProject(arg0, guildId, arg2) {
  let closure_0;
  let closure_1;
  let closure_2;
  let project;
  _require = arg0;
  importDefault = arg2;
  let tmp2 = dependencyMap;
  let tmp = _require;
  const useIsConjureGuildEnabled = require("ConjureGuildExperiment").useIsConjureGuildEnabled;
  const tmp3 = require("ConjureGuildExperiment");
  let tmp5 = useIsConjureGuildEnabled({ guildId, location: "ConjureAppHoverCard" }) && null != guildId;
  dependencyMap = tmp5;
  let items = [arg2, arg0];
  const effect = project.useEffect(() => {
    const tmp = closure_1 && null != closure_0;
    if (tmp) {
      const items = [closure_0];
      const obj = ConjureActionCreators;
      const missingConjureProjects = obj.loadMissingConjureProjects(items);
    }
  }, items);
  const items1 = [ConjureProjectStore];
  const items2 = [arg0];
  const tmpResult = tmp(504);
  const stateFromStoresObject = tmpResult.useStateFromStoresObject(items1, () => {
    let result;
    let tmp2 = null;
    if (null != closure_0) {
      project = ConjureProjectStore.getProject(tmp);
      if (project == null) {
        project = null;
      }
      tmp2 = project;
    }
    const obj = { project: tmp2, isUnavailable: result };
    result = null != tmp;
    if (result) {
      const obj2 = ConjureActionCreators;
      result = obj2.isConjureProjectUnavailable(tmp);
    }
    return obj;
  }, items2);
  project = stateFromStoresObject.project;
  const isUnavailable = stateFromStoresObject.isUnavailable;
  const tmp8 = useConjureOpensExternalAppDefault(arg0);
  let closure_5 = tmp8;
  const items3 = [project, tmp5, tmp8, arg0, isUnavailable];
  return project.useMemo(() => {
    let tmp2;
    let tmp5;
    const obj = { project, remixProject: tmp2, editProject: tmp5, isSettled: null == closure_0 || null != project || isUnavailable };
    tmp2 = null;
    if (closure_2) {
      tmp2 = null;
      if (!hasOwnProperty) {
        tmp2 = null;
        if (null != project) {
          tmp2 = null;
          if (React3(project)) {
            tmp2 = tmp;
          }
        }
      }
    }
    tmp5 = null;
    if (null != project) {
      tmp5 = null;
      if (hasOwnProperty(project)) {
        tmp5 = tmp;
      }
    }
    return obj;
  }, items3);
};
