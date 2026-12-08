// Module ID: 15779
// Function ID: 15780
// Name: useConjureServerWidgetUpsell
// Dependencies: [32, 5, 19, 1233, 5060, 1389, 15780, 5018, 1197, 510, 15781, 15787, 504, 7619, 5576, 11823, 14998, 2]
// Exports: dismissServerWidgetUpsell, useConjureServerWidgetUpsellDetails, useConjureServerWidgetUpsellOffers

// Module 15779 (useConjureServerWidgetUpsell)
import Storage4 from "Storage" /* 510 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import GuildStore from "GuildStore" /* 5060 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureServerWidgetStore from "ConjureServerWidgetStore" /* 15780 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c2, c3, c4, currentUser, dependencyMap, importDefault;

function getLegacyDismissedGuildIds(arg0) {
  let tmp5;
  if (null == arg0) {
    tmp5 = closure_11;
  } else {
    const Storage = Storage4.Storage;
    const value = Storage.get(conjureServerWidgetUpsellDismissals);
    tmp5 = undefined;
    if (value != null) {
      tmp5 = value[arg0];
    }
    if (tmp5 == null) {
      tmp5 = closure_11;
    }
  }
  return tmp5;
}
function migrateLegacyServerWidgetUpsellDismissals() {
  return obj(...arguments);
}
let obj = function _migrateLegacyServerWidgetUpsellDismissals() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp;
    function removeLegacyDismissals(arg0) {
      closure_0 = arg0;
      const tmp = closure_1_0;
      const _Object = Object;
      const _Object2 = Object;
      const Storage = closure_1_0(closure_1_2[9]).Storage;
      obj = Storage.get(closure_1_10);
      if (obj == null) {
        obj = {};
      }
      const entries1 = entries(obj);
      const fromEntriesResult = fromEntries(entries1.filter((item) => {
        let tmp;
        [tmp] = item;
        return tmp !== closure_0;
      }));
      if (0 === Object.keys(fromEntriesResult).length) {
        const Storage3 = tmp(tmp2[9]).Storage;
        Storage3.remove(closure_1_10);
      } else {
        const Storage2 = tmp(tmp2[9]).Storage;
        const result = Storage2.set(tmp3, fromEntriesResult);
      }
    }
    let closure_0 = arg0;
    let closure_1 = value;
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
        let closure_2;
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
            closure_2 = tmp;
            let found;
            const arr3 = getLegacyDismissedGuildIds(closure_0);
            const arr2 = closure_1;
            if (0 !== arr3.length) {
              found = arr2.filter((guild_id) => {
                const tmp = null != guild_id.guild_id && closure_1_1.includes(guild_id.guild_id);
                return tmp;
              });
              if (found.length > 0) {
                let tmp8 = _require;
                const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
                c3 = 1;
                c4 = 1;
                const obj4 = {
                  value: PreloadedUserSettingsActionCreators.updateAsync("applications", async (appSettings) => {
                                closure_0 = appSettings;
                                const found = closure_1_2.filter((item) => {
                                  let prop;
                                  if (appSettings.appSettings[item.application_id] != null) {
                                    prop = tmp.serverWidgetUpsellDismissed;
                                  }
                                  return !prop;
                                });
                                if (0 === found.length) {
                                  return false;
                                } else {
                                  const tmp = found;
                                  const iter = found[Symbol.iterator]();
                                  const nextResult = iter.next();
                                  while (iter !== undefined) {
                                    let tmp5 = appSettings.appSettings[nextResult.application_id];
                                    appSettings = appSettings.appSettings;
                                    let application_id = nextResult.application_id;
                                    let ApplicationSettings = closure_2_0(closure_2_2[8]).ApplicationSettings;
                                    obj = { serverWidgetUpsellDismissed: true };
                                    let create = ApplicationSettings.create;
                                    let merged = Object.assign(tmp5);
                                    appSettings[application_id] = create(obj);
                                    continue;
                                  }
                                }
                              }, require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION),
                  done: false
                };
                return obj4;
              }
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        }
        let tmp5 = closure_2;
        let tmp6 = closure_0;
        let tmp7 = removeLegacyDismissals(closure_0);
      } catch (tmp10) {
        c4 = 3;
        throw tmp10;
      }
    }
  });
  return obj(...arguments);
};
const conjureServerWidgetUpsellDismissals = "conjureServerWidgetUpsellDismissals";
let closure_11 = [];
let result = size.fileFinishedImporting("modules/conjure/server_widgets/useConjureServerWidgetUpsell.tsx");

export function dismissServerWidgetUpsell(applicationId) {
  _require = applicationId;
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  PreloadedUserSettingsActionCreators.updateAsync("applications", async (appSettings) => {
    let prop;
    const tmp = applicationId;
    if (appSettings.appSettings[applicationId] != null) {
      prop = tmp2.serverWidgetUpsellDismissed;
    }
    if (prop) {
      return false;
    } else {
      appSettings = appSettings.appSettings;
      const ApplicationSettings = preloaded_user_settings.ApplicationSettings;
      const create = ApplicationSettings.create;
      obj = { serverWidgetUpsellDismissed: true };
      const merged = Object.assign(tmp2);
      appSettings[tmp] = create(obj);
    }
  }, require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION);
}
export { migrateLegacyServerWidgetUpsellDismissals };
export function useConjureServerWidgetUpsellOffers() {
  let closure_1;
  let fetchState;
  let first;
  let settings;
  let stateFromStores;
  let tmp = require("useConjureServerWidgetOffers")();
  _require = tmp;
  const tmp2 = require("useIsWidgetLimitReached")();
  importDefault = tmp2;
  obj = require("get initialized");
  let items = [settings];
  stateFromStores = obj.useStateFromStores(items, () => {
    const applications = settings.settings.applications;
    let appSettings;
    if (applications != null) {
      appSettings = applications.appSettings;
    }
    return appSettings;
  });
  let obj2 = require("get initialized");
  const items1 = [UserStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let obj3 = require("get initialized");
  const items2 = [ConjureServerWidgetStore];
  const stateFromStores2 = obj3.useStateFromStores(items2, () => {
    let projects = null;
    obj = fetchState;
    if ("success" === fetchState.getFetchState()) {
      projects = obj.getProjects();
    }
    return projects;
  });
  let tmp6 = stateFromStores1(first.useState(() => {
    let tmp6;
    if (null == stateFromStores1) {
      tmp6 = closure_11;
    } else {
      const Storage = Storage4.Storage;
      const value = Storage.get(conjureServerWidgetUpsellDismissals);
      tmp6 = undefined;
      if (value != null) {
        tmp6 = value[tmp];
      }
      if (tmp6 == null) {
        tmp6 = closure_11;
      }
    }
    return tmp6;
  }), 2);
  first = tmp6[0];
  settings = tmp6[1];
  const items3 = [stateFromStores1, stateFromStores2, first];
  const effect = first.useEffect(() => {
    function migrate() {
      return closure_0(...arguments);
    }
    if (null != stateFromStores1) {
      const tmp = stateFromStores2;
      if (null != stateFromStores2) {
        if (0 !== first.length) {
          const tmp3 = stateFromStores2;
          closure_0 = stateFromStores2(function*(arg0, value) {
            if (c2 === 2) {
              c2 = 3;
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
                    closure_0 = tmp;
                    c1 = 1;
                    c2 = 1;
                    const obj4 = { value: migrateLegacyServerWidgetUpsellDismissals(stateFromStores1, stateFromStores2), done: false };
                    return obj4;
                  }
                } else if (arg0 === 1) {
                  c2 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  settings(getLegacyDismissedGuildIds(stateFromStores1));
                  c2 = 3;
                  return { value: "JSON", done: null };
                }
              } catch (tmp13) {
                c2 = 3;
                throw tmp13;
              }
            }
          });
          migrate();
        }
      }
    }
  }, items3);
  const items4 = [tmp, stateFromStores, tmp2, first];
  return first.useMemo(() => {
    let items;
    const tmp = closure_1;
    if (tmp) {
      items = [];
    } else {
      let found = closure_0.filter((guildId) => !first.includes(guildId.guildId));
      items = found.flatMap((item) => {
        let guildId;
        let widgets;
        ({ guildId: closure_0, widgets } = item);
        const found = widgets.filter((item) => {
          let prop;
          if (closure_1_2 != null) {
            if (tmp[item.applicationId] != null) {
              prop = tmp4.serverWidgetUpsellDismissed;
            }
          }
          return !prop;
        });
        return found.map((widget) => ({ guildId, widget }));
      });
    }
    return items;
  }, items4);
}
export function useConjureServerWidgetUpsellDetails(userId, widget, guildId) {
  let closure_2;
  let tmp11;
  _require = guildId;
  const applicationId = widget.applicationId;
  obj = require("get initialized");
  const items = [GuildStore];
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  const obj2 = require("useGetOrFetchApplications");
  const getOrFetchApplication = obj2.useGetOrFetchApplication(applicationId);
  const items1 = [ConjureServerWidgetStore];
  const items2 = [applicationId];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items1, () => {
    const project = ConjureServerWidgetStore.getProject(applicationId);
    let owner_user_id;
    if (project != null) {
      owner_user_id = project.owner_user_id;
    }
    return owner_user_id;
  }, items2);
  let tmp6;
  const obj4 = require("ConjureGuildExperiment");
  const obj5 = { guildId, location: "ConjureServerWidgetUpsell" };
  const tmp = _require;
  if (obj4.useIsConjureGuildEnabled(obj5)) {
    tmp6 = stateFromStores1;
  }
  const tmpResult = tmp(11823);
  const messageAuthorUser = tmpResult.useMessageAuthorUser(tmp6);
  const tmp8 = applicationId(14998)(userId, applicationId);
  dependencyMap = tmp8;
  [][0] = tmp8;
  let tmp10 = null;
  if (null != stateFromStores) {
    tmp10 = null;
    if (null != getOrFetchApplication) {
      const obj6 = { guild: stateFromStores, application: getOrFetchApplication, creator: tmp11, rendererProps: tmp9 };
      tmp11 = null;
      if (null != tmp6) {
        tmp11 = messageAuthorUser;
      }
      tmp10 = obj6;
    }
  }
  return tmp10;
}
