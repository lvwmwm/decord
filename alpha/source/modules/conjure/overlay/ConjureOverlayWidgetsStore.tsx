// Module ID: 16087
// Function ID: 16088
// Name: ConjureOverlayWidgetsStore
// Dependencies: [16088, 5552, 1071, 16091, 16094, 504, 572, 2]

// Module 16087 (ConjureOverlayWidgetsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import OverlayLayoutConstants from "OverlayLayoutConstants" /* 16091 */;
import conjureOverlayApps from "conjureOverlayApps" /* 16094 */;
import LayoutStore from "LayoutStore" /* 16088 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

let closure_7, closure_9, dependencyMap, widgetsByTypeAndLayout;

const f113180 = (application_id) => application_id.application_id;
function syncProjects() {
  let constants;
  let tmp3;
  const f113182 = (item, index) => item === closure_0[index];
  function getLayoutApplicationIds() {
    set = new Set();
    widgetsByTypeAndLayout = widgetsByTypeAndLayout.getWidgetsByTypeAndLayout(constants.CONJURE, OVERLAY_V3_LAYOUT_ID);
    for (const item10017 of widgetsByTypeAndLayout) {
      let applicationId = item10017.meta.applicationId;
      if (typeof applicationId === "string") {
        let addResult = set.add(tmp2);
      }
      continue;
    }
    return set;
  }
  const ownedProjects = ConjureProjectStore.getOwnedProjects();
  let found = ownedProjects.filter(set(16094).isConjureOverlayApp);
  let closure_0 = found;
  const obj = ConjureProjectStore;
  const tmp = found.length === found.length && found.every(f113182);
  if (!tmp) {
    if (0 === found.length) {
      found = items;
    }
  }
  set = new Set(found.map((application_id) => application_id.application_id));
  dependencyMap = getLayoutApplicationIds();
  items = [...found];
  const items1 = [];
  const arraySpreadResult = HermesBuiltin.arraySpread(items1, closure_9, 0);
  new Set(closure_9.map(f113180));
  const ownedProjects1 = obj.getOwnedProjects();
  HermesBuiltin.arraySpread(items1, ownedProjects1.filter((application_id) => {
    const obj = conjureOverlayApps;
    const result = obj.isConjureServerOverlayApp(application_id) && !set.has(application_id.application_id);
    return result;
  }), arraySpreadResult);
  HermesBuiltin.arraySpread(items, items1.filter((application_id) => {
    const hasItem = set.has(application_id.application_id);
    const hasItem1 = !hasItem && set.has(application_id.application_id);
    return hasItem1;
  }), tmp3);
  closure_0 = items;
  items.length === items.length && items.every(f113182);
}
function handleLayoutChange() {
  syncProjects();
  return closure_7 !== closure_7;
}
function markServerListStale(guildId) {
  guildId = guildId.guildId;
  items = [];
  const arraySpreadResult = HermesBuiltin.arraySpread(items, closure_9, 0);
  set = new Set(closure_9.map(f113180));
  const ownedProjects = ConjureProjectStore.getOwnedProjects();
  HermesBuiltin.arraySpread(items, ownedProjects.filter((application_id) => {
    const obj = conjureOverlayApps;
    const result = obj.isConjureServerOverlayApp(application_id) && !set.has(application_id.application_id);
    return result;
  }), arraySpreadResult);
  if (items.some((guild_id) => guild_id.guild_id === guildId)) {
    closure_12 = closure_12 + 1;
  } else {
    return false;
  }
}
const OverlayWidgets = Constants.OverlayWidgets;
const OVERLAY_V3_LAYOUT_ID = OverlayLayoutConstants.OVERLAY_V3_LAYOUT_ID;
let items = [];
const metroImportDefault = items;
let closure_8 = items;
const React4 = items;
let c10 = false;
let c11 = 0;
let closure_12 = 0;
let set = new Set();
const Store = get_initializedDefault.Store;
class ConjureOverlayWidgetsStore extends Store {
  initialize() {
    this.waitFor(ConjureProjectStore, LayoutStore);
    LayoutStore.initializeIfNeeded();
    syncProjects();
    items = [ConjureProjectStore];
    this.syncWith(items, () => {
      syncProjects();
      return true;
    });
    const items1 = [LayoutStore];
    this.syncWith(items1, handleLayoutChange);
  }
  getProjects() {
    return closure_7;
  }
  getOwnedProjects() {
    return closure_8;
  }
  getServerProjects() {
    return closure_9;
  }
  getProject(arg0) {
    let closure_0 = arg0;
    if (null != arg0) {
      let found = closure_7.find((application_id) => application_id.application_id === closure_0);
      if (found == null) {
        found = closure_9.find((application_id) => application_id.application_id === closure_0);
      }
      return found;
    }
  }
  isServerProjectEnabled(arg0) {
    let closure_0 = arg0;
    return closure_7.some((application_id) => application_id.application_id === closure_0);
  }
  getServerStaleVersion() {
    return closure_12;
  }
  hasOwnedFetchSucceeded() {
    return ConjureProjectStore.hasFetchedOwnedProjects();
  }
  hasServerFetchSucceeded() {
    return c10;
  }
  getServerFetchFailures() {
    return c11;
  }
}
const prototype = ConjureOverlayWidgetsStore.prototype;
ConjureOverlayWidgetsStore.displayName = "ConjureOverlayWidgetsStore";
let obj = {
  CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_SUCCESS: function handleServerFetchSuccess(arg0) {
    let found;
    let items1;
    let projectIds;
    let projects;
    ({ projects, projectIds } = arg0);
    set = null;
    if (null != projectIds) {
      const _Set = Set;
      items = [];
      const arraySpreadResult = HermesBuiltin.arraySpread(items, projectIds, 0);
      HermesBuiltin.arraySpread(items, projects.map((id) => id.id), arraySpreadResult);
      const self = this;
      const self2 = this;
      set = new Set(items);
    }
    if (null != set) {
      found = items1.filter((id) => !set.has(id.id));
    } else {
      found = [];
    }
    items1 = [
      ...found,
      ...projects.filter((id) => {
        const hasItem = set.has(id.id);
        let result = !hasItem;
        if (result) {
          const obj = set(dependencyMap[4]);
          result = obj.isConjureServerOverlayApp(id);
        }
        return result;
      })
    ];
    if (0 === items1.length) {
      items1 = items;
    }
    c10 = true;
    c11 = 0;
    syncProjects();
  },
  CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_FAIL: function handleServerFetchFail() {
    c11 = c11 + 1;
  },
  INTEGRATION_DELETE: markServerListStale,
  GUILD_INTEGRATIONS_UPDATE: markServerListStale,
  CONJURE_SERVER_OVERLAY_WIDGETS_GUILD_REMOVE: function handleServerGuildRemove(guildId) {
    guildId = guildId.guildId;
    let found = closure_9.filter((guild_id) => guild_id.guild_id !== guildId);
    if (found.length === closure_9.length) {
      return false;
    } else {
      if (0 === found.length) {
        found = items;
      }
      closure_9 = found;
      syncProjects();
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    if (true === projectId.forgotten) {
      return false;
    } else {
      set.add(projectId);
      let found = closure_9.filter((id) => id.id !== projectId);
      if (found.length === closure_9.length) {
        return false;
      } else {
        if (0 === found.length) {
          found = items;
        }
        closure_9 = found;
        syncProjects();
      }
    }
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    c10 = false;
    c11 = 0;
    closure_12 = closure_12 + 1;
    syncProjects();
  },
  LOGOUT: function handleLogout() {
    closure_7 = items;
    closure_8 = items;
    closure_9 = items;
    c10 = false;
    c11 = 0;
    closure_12 = closure_12 + 1;
    set.clear();
  }
};
const conjureOverlayWidgetsStore = new ConjureOverlayWidgetsStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/overlay/ConjureOverlayWidgetsStore.tsx");

export default conjureOverlayWidgetsStore;
