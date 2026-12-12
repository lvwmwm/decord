// Module ID: 15203
// Function ID: 15204
// Name: conjureProjectConnection
// Dependencies: [5423, 572, 5363, 7814, 2]

// Module 15203 (conjureProjectConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5363 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7814 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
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
