// Module ID: 15560
// Function ID: 15561
// Name: conjureProjectConnection
// Dependencies: [5552, 572, 5490, 7986, 2]

// Module 15560 (conjureProjectConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5490 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7986 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

let obj = {
  project_named(name, projectId) {
    let obj2;
    projectId = projectId.projectId;
    const project = ConjureProjectStore.getProject(projectId);
    const tmp2 = null != project && null != name.name;
    if (tmp2) {
      const obj = { type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: obj2 };
      obj2 = { name: name.name };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const merged = Object.assign(project);
      dispatch(obj);
    }
    const ignoreErrors = utils_FunctionUtils.ignoreErrors;
    utils_FunctionUtils;
    const obj3 = ConjureActionCreators;
    ignoreErrors(obj3.refreshPreviewApplication(projectId));
  },
  app_profile_updated(arg0, projectId) {
    projectId = projectId.projectId;
    const ignoreErrors = utils_FunctionUtils.ignoreErrors;
    utils_FunctionUtils;
    const obj = ConjureActionCreators;
    ignoreErrors(obj.refreshPreviewApplication(projectId));
    const ignoreErrors2 = utils_FunctionUtils.ignoreErrors;
    utils_FunctionUtils;
    const getProject = ConjureActionCreators.getProject;
    ConjureActionCreators;
    const obj2 = ConjureActionCreators;
    ignoreErrors2(getProject(projectId, undefined, obj2.currentSession()));
  }
};
const result = size.fileFinishedImporting("modules/conjure/projects/conjureProjectConnection.tsx");

export const projectStepHandlers = obj;
