// Module ID: 20775
// Function ID: 20776
// Name: ConjurePinnedAppsMigrationManager
// Dependencies: [5, 1234, 502, 5552, 7994, 1081, 572, 7995, 5231, 8000, 7786, 2]

// Module 20775 (ConjurePinnedAppsMigrationManager)
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps" /* 7995 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7786 */;
import size from "module_2" /* 2 */;

let c1, c2, c3, c4, set;

let obj = function _deferNotifyLegacyUpdated() {
  obj = _asyncToGenerator(async (arg0, value) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_0 = tmp3;
            c1 = 1;
            c2 = 1;
            const obj4 = { value: Promise.resolve(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          obj = closure_128_1(closure_128_2[6]);
          obj.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
          c2 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp9) {
        c2 = 3;
        throw tmp9;
      }
    }
  });
  return obj(...arguments);
};
function migrateLegacyPinnedConjureApps() {
  let found;
  const id = AuthenticationStore.getId();
  if (null != id) {
    const tmp12 = UserSettingsTypes;
    if (UserSettingsProtoStore.hasLoaded(UserSettingsTypes.PRELOADED_USER_SETTINGS)) {
      obj = found(7995);
      const legacyPinnedProjectIds = obj.getLegacyPinnedProjectIds(id);
      if (0 !== legacyPinnedProjectIds.length) {
        if (null == UserSettingsProtoStore.getFullState()[tmp12.PRELOADED_USER_SETTINGS].editInfo.protoToSave) {
          c9 = false;
          found = legacyPinnedProjectIds.filter(tmp2(7995).isValidFixed64Id);
          const conjure = obj4.settings.conjure;
          let pinnedProjectIds;
          if (conjure != null) {
            pinnedProjectIds = conjure.pinnedProjectIds;
          }
          if (pinnedProjectIds == null) {
            pinnedProjectIds = [];
          }
          const _Math = Math;
          let bound = Math.max(0, tmp2(7995).MAX_PINNED_CONJURE_APPS - pinnedProjectIds.length);
          const found1 = found.filter((item) => !pinnedProjectIds.includes(item));
          if (0 !== found1.slice(0, bound).length) {
            const PreloadedUserSettingsActionCreators = tmp2(5231).PreloadedUserSettingsActionCreators;
            PreloadedUserSettingsActionCreators.updateAsync("conjure", async (pinnedProjectIds) => {
              pinnedProjectIds = pinnedProjectIds.pinnedProjectIds;
              const bound = Math.max(0, conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS - pinnedProjectIds.length);
              found = found.filter((item) => !pinnedProjectIds.includes(item));
              const substr = found.slice(0, bound);
              if (0 === substr.length) {
                return false;
              } else {
                const items = [];
                HermesBuiltin.arraySpread(items, substr, HermesBuiltin.arraySpread(items, pinnedProjectIds, 0));
                pinnedProjectIds.pinnedProjectIds = items;
              }
            }, found(5231).UserSettingsDelay.INFREQUENT_USER_ACTION);
          } else {
            const _Set = Set;
            const self = this;
            const self2 = this;
            set = new Set(legacyPinnedProjectIds.filter((item) => {
              obj = conjureLegacyPinnedApps;
              const isValidFixed64IdResult = obj.isValidFixed64Id(item);
              let hasItem = !isValidFixed64IdResult;
              if (isValidFixed64IdResult) {
                hasItem = pinnedProjectIds.includes(item);
              }
              return hasItem;
            }));
            let result = set.size > 0;
            if (result) {
              const tmp2Result = found(7995);
              result = tmp2Result.removeLegacyPinnedProjectIds(id, set);
            }
            if (result) {
              const obj3 = pinnedProjectIds(572);
              obj3.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
            }
          }
        } else {
          c9 = true;
        }
      }
    }
  }
}
function deferMigrateForUser() {
  return obj(...arguments);
}
obj = function _deferMigrateForUser() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp4;
            let closure_1 = tmp;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: Promise.resolve(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          if (closure_130_5.getId() === closure_0) {
            closure_130_11();
          }
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp14) {
        c4 = 3;
        throw tmp14;
      }
    }
  });
  return obj(...arguments);
};
function deferUnpinForUser() {
  return obj(...arguments);
}
obj = function _deferUnpinForUser() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c5;
    let c6;
    let closure_3;
    let closure_4;
    let flag;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    await Promise.resolve();
    const isPinnedResult = closure_132_5.getId() === closure_0 && closure_132_7.isPinned(closure_1);
    if (isPinnedResult) {
      let tmp11 = flag;
      if (tmp11) {
        const project = closure_132_6.getProject(closure_1);
        let install_scope;
        if (project != null) {
          install_scope = project.install_scope;
        }
        tmp11 = "user" === install_scope;
      }
      if (!tmp11) {
        obj = closure_132_0(closure_132_2[9]);
        const result = obj.unpinConjureAppFromRail(closure_1);
      }
    }
    await "JSON";
    flag = closure_2;
    if (closure_2 === undefined) {
      flag = false;
    }
    return "formatToPlainString";
  });
  return obj(...arguments);
};
function handlePostConnectionOpen() {
  const id = AuthenticationStore.getId();
  let tmp2 = null != id;
  if (tmp2) {
    obj = conjureLegacyPinnedApps;
    tmp2 = 0 !== obj.getLegacyPinnedProjectIds(id).length;
  }
  if (tmp2) {
    deferMigrateForUser(id);
  }
}
function handleUserSettingsProtoUpdate(local) {
  let pinnedProjectIds;
  function deferNotifyLegacyUpdated() {
    return obj(...arguments);
  }
  if (true !== local.local) {
    if (true !== local.partial) {
      if (local.settings.type === UserSettingsTypes.PRELOADED_USER_SETTINGS) {
        const id = AuthenticationStore.getId();
        if (null != id) {
          const obj3 = pinnedProjectIds(7995);
          const legacyPinnedProjectIds = obj3.getLegacyPinnedProjectIds(id);
          if (0 !== legacyPinnedProjectIds.length) {
            const conjure = local.settings.proto.conjure;
            pinnedProjectIds = undefined;
            if (conjure != null) {
              pinnedProjectIds = conjure.pinnedProjectIds;
            }
            if (pinnedProjectIds == null) {
              pinnedProjectIds = [];
            }
            const _Set = Set;
            const self = this;
            const self2 = this;
            set = new Set(legacyPinnedProjectIds.filter((item) => {
              obj = conjureLegacyPinnedApps;
              const isValidFixed64IdResult = obj.isValidFixed64Id(item);
              let hasItem = !isValidFixed64IdResult;
              if (isValidFixed64IdResult) {
                hasItem = pinnedProjectIds.includes(item);
              }
              return hasItem;
            }));
            let result = set.size > 0;
            if (result) {
              const tmp13Result = pinnedProjectIds(7995);
              result = tmp13Result.removeLegacyPinnedProjectIds(id, set);
            }
            if (result) {
              deferNotifyLegacyUpdated();
            }
            const tmp6 = c9;
            if (tmp6) {
              c9 = false;
              const tmp13Result2 = pinnedProjectIds(7995);
              if (tmp13Result2.getLegacyPinnedProjectIds(id).length > 0) {
                deferMigrateForUser(id);
              }
            }
          }
        }
      }
    }
  }
}
function handleProjectDelete(projectId) {
  projectId = projectId.projectId;
  if (true !== projectId.forgotten) {
    if (ConjurePinnedAppsStore.isPinned(projectId)) {
      const id = AuthenticationStore.getId();
      if (null != id) {
        deferUnpinForUser(id, projectId);
      }
    }
  }
}
function handleProjectUpdate(project) {
  project = project.project;
  if (null != project) {
    if ("user" !== project.install_scope) {
      if (ConjurePinnedAppsStore.isPinned(project.id)) {
        const id = AuthenticationStore.getId();
        if (null != id) {
          deferUnpinForUser(id, project.id, true);
        }
      }
    }
  }
}
const UserSettingsTypes = UserSettingsConstants.UserSettingsTypes;
let c9 = false;
class ConjurePinnedAppsMigrationManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    obj = { CONJURE_PROJECT_DELETE_SUCCESS: handleProjectDelete, CONJURE_PROJECT_UPDATE: handleProjectUpdate, CONJURE_PROJECT_UPDATE_SUCCESS: handleProjectUpdate, POST_CONNECTION_OPEN: handlePostConnectionOpen, USER_SETTINGS_PROTO_UPDATE: handleUserSettingsProtoUpdate };
    applyArgumentsResult.actions = obj;
    return applyArgumentsResult;
  }
}
const conjurePinnedAppsMigrationManager = new ConjurePinnedAppsMigrationManager();
let result = size.fileFinishedImporting("modules/conjure/rail/ConjurePinnedAppsMigrationManager.tsx");

export default conjurePinnedAppsMigrationManager;
export { migrateLegacyPinnedConjureApps };
