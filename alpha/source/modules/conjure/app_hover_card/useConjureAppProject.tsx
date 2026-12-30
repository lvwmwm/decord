// Module ID: 14404
// Function ID: 14405
// Name: useConjureAppProject
// Dependencies: [19, 5311, 5262, 5330, 1392, 5552, 5791, 7989, 504, 1456, 14141, 14405, 2]
// Exports: default

// Module 14404 (useConjureAppProject)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7989 */;
import useEditableConjureProject from "useEditableConjureProject" /* 14141 */;
import useConjureOpensExternalAppDefault from "useConjureOpensExternalApp" /* 14405 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, closure_6, dependencyMap, importDefault;

const canRemixProject = ConjureProjectStore2.canRemixProject;
const ConjureAppHoverCard = "ConjureAppHoverCard";
let result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppProject.tsx");

export default function useConjureAppProject(arg0, guildId, arg2) {
  let canEdit;
  let closure_0;
  let closure_1;
  let closure_2;
  let isUnavailable;
  let project;
  _require = arg0;
  importDefault = arg2;
  let tmp = _require;
  let tmp2 = dependencyMap;
  const useIsConjureGuildEnabled = require("ConjureGuildExperiment").useIsConjureGuildEnabled;
  let obj = { guildId, location: ConjureAppHoverCard };
  const tmp3 = require("ConjureGuildExperiment");
  let tmp5 = useIsConjureGuildEnabled(obj) && null != guildId;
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
  const items1 = [ConjureProjectStore, isUnavailable, canEdit, closure_6, UserStore, ];
  const useStateFromStoresObject = tmp(504).useStateFromStoresObject;
  tmp(504);
  items1[5] = tmp(1456).ApexExperimentStore;
  const items2 = [arg0];
  const stateFromStoresObject = useStateFromStoresObject(items1, () => {
    let obj2;
    let result;
    let tmp2 = null;
    if (null != closure_0) {
      project = ConjureProjectStore.getProject(tmp);
      if (project == null) {
        project = null;
      }
      tmp2 = project;
    }
    const obj = { project: tmp2, canEdit: obj2.canEditConjureProject(tmp2, ConjureAppHoverCard, { autoTrackExposure: false }), isUnavailable: result };
    result = null != tmp;
    obj2 = useEditableConjureProject;
    if (result) {
      const tmp5Result = ConjureActionCreators;
      result = tmp5Result.isConjureProjectUnavailable(tmp);
    }
    return obj;
  }, items2);
  project = stateFromStoresObject.project;
  canEdit = stateFromStoresObject.canEdit;
  isUnavailable = stateFromStoresObject.isUnavailable;
  const tmp9 = useConjureOpensExternalAppDefault(arg0);
  closure_6 = tmp9;
  const items3 = [project, tmp5, tmp9, canEdit, arg0, isUnavailable];
  return project.useMemo(() => {
    let tmp2;
    let tmp5;
    const obj = { project, remixProject: tmp2, editProject: tmp5, isSettled: null == closure_0 || null != project || isUnavailable };
    tmp2 = null;
    if (closure_2) {
      tmp2 = null;
      if (!closure_6) {
        tmp2 = null;
        if (null != project) {
          tmp2 = null;
          if (canRemixProject(project)) {
            tmp2 = tmp;
          }
        }
      }
    }
    tmp5 = null;
    if (canEdit) {
      tmp5 = tmp;
    }
    return obj;
  }, items3);
};
