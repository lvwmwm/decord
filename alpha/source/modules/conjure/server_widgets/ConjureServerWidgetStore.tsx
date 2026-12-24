// Module ID: 11038
// Function ID: 11039
// Name: ConjureServerWidgetStore
// Dependencies: [5553, 504, 572, 2]

// Module 11038 (ConjureServerWidgetStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const items = [];
let found = items;
let unattempted = "unattempted";
const set = new Set();
const Store = get_initializedDefault.Store;
class ConjureServerWidgetStore extends Store {
  getProjects() {
    return found;
  }
  getProject(arg0) {
    let closure_0 = arg0;
    return found.find((application_id) => application_id.application_id === closure_0);
  }
  getFetchState() {
    return unattempted;
  }
}
const prototype = ConjureServerWidgetStore.prototype;
ConjureServerWidgetStore.displayName = "ConjureServerWidgetStore";
const obj = {
  CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START: function handleFetchStart() {
    unattempted = "loading";
  },
  CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS: function handleFetchSuccess(projects) {
    projects = projects.projects;
    found = projects.filter((id) => {
      const hasItem = set.has(id.id);
      let tmp2 = !hasItem;
      if (tmp2) {
        let tmp3 = "guild" === id.install_scope;
        if (tmp3) {
          const supported_surfaces = id.supported_surfaces;
          let hasItem1;
          if (supported_surfaces != null) {
            hasItem1 = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
          }
          tmp3 = true === hasItem1;
        }
        tmp2 = tmp3;
      }
      return tmp2;
    });
    if (0 === found.length) {
      found = items;
    }
    unattempted = "success";
  },
  CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL: function handleFetchFail() {
    unattempted = "error";
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    if (true === projectId.forgotten) {
      return false;
    } else {
      set.add(projectId);
      found = found.filter((id) => id.id !== projectId);
      if (found.length === found.length) {
        return false;
      } else if (0 === found.length) {
        found = items;
      }
    }
  },
  LOGOUT: function handleLogout() {
    found = items;
    unattempted = "unattempted";
    set.clear();
  }
};
const conjureServerWidgetStore = new ConjureServerWidgetStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/ConjureServerWidgetStore.tsx");

export default conjureServerWidgetStore;
