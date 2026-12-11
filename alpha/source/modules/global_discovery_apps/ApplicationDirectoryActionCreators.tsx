// Module ID: 13043
// Function ID: 13044
// Name: ApplicationDirectoryActionCreators
// Dependencies: [5, 5765, 2196, 1363, 7668, 13044, 13045, 13040, 13046, 13047, 1071, 572, 13048, 1287, 13041, 1381, 13055, 13056, 13057, 2]
// Exports: fetchCollections, fetchIntegrationApplicationIdsForMyGuilds, getApplication, getCategories, getEmbedApplication, getSimilarApplications, search

// Module 13043 (ApplicationDirectoryActionCreators)
import Constants from "Constants" /* 1071 */;
import ApplicationDirectoryApplicationsStore2 from "ApplicationDirectoryApplicationsStore" /* 7668 */;
import ApplicationDirectorySearchStore2 from "ApplicationDirectorySearchStore" /* 13040 */;
import ApplicationDirectoryCollectionsStore2 from "ApplicationDirectoryCollectionsStore" /* 13045 */;
import ApplicationDirectorySimilarApplicationsStore2 from "ApplicationDirectorySimilarApplicationsStore" /* 13046 */;
import MyGuildApplicationsStore2 from "MyGuildApplicationsStore" /* 13047 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import DevSettingsStore from "DevSettingsStore" /* 5765 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import DeveloperOptionsStore from "DeveloperOptionsStore" /* 1363 */;
import ApplicationDirectoryCategoriesStore from "ApplicationDirectoryCategoriesStore" /* 13044 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ApplicationDirectoryApplicationsStore = ApplicationDirectoryApplicationsStore2;
const MyGuildApplicationsStore = MyGuildApplicationsStore2;
let _require, c5, importDefault, isInvalidApplication, query;

let obj = function _getApplication() {
  obj = _asyncToGenerator(async (applicationId) => {
    let closure_3;
    let closure_4;
    let closure_1 = arg1;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let obj9;
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let applicationLastFetchTime;
          let applicationFetchState;
          let obj5;
          let dontRefetchMs;
          let noCache;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              applicationLastFetchTime = tmp;
              applicationFetchState = tmp4;
              obj5 = closure_1;
              if (closure_1 === undefined) {
                obj5 = {};
              }
              closure_2 = undefined;
              applicationFetchState = undefined;
              applicationLastFetchTime = undefined;
              dontRefetchMs = undefined;
              noCache = undefined;
              body = undefined;
              c7 = 1;
              c8 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c7) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                return { value, done: true };
              } else {
                const _Date = Date;
                closure_2 = Date.now();
                applicationFetchState = closure_132_6.getApplicationFetchState(applicationId);
                applicationLastFetchTime = closure_132_6.getApplicationLastFetchTime(applicationId);
                dontRefetchMs = obj5.dontRefetchMs;
                noCache = obj5.noCache;
                if (applicationFetchState !== closure_132_7.FETCHING) {
                  if (null != applicationLastFetchTime) {
                    closure_2 = dontRefetchMs;
                    if (dontRefetchMs == null) {
                      closure_2 = closure_132_18;
                    }
                  }
                  const obj8 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId };
                  const obj6 = closure_132_1(closure_132_2[11]);
                  obj6.dispatch(obj8);
                  c6 = 1;
                  const HTTP = closure_132_0(closure_132_2[13]).HTTP;
                  const request = { url: closure_132_17.APPLICATION_DIRECTORY_APPLICATION(applicationId), query: obj9, rejectWithError: true };
                  const get = HTTP.get;
                  c7 = 3;
                  c8 = 1;
                  obj9 = { locale: closure_132_5.locale, nocache: noCache };
                  const obj10 = { value: get(request), done: false };
                  return obj10;
                }
              }
            } else if (2 === c7) {
              c6 = 0;
              const obj11 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE", applicationId, isInvalidApplication: true };
              const obj4 = closure_132_1(closure_132_2[11]);
              obj4.dispatch(obj11);
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              return { value, done: true };
            } else {
              body = value;
              const obj13 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: body.body };
              obj = closure_132_1(closure_132_2[11]);
              obj.dispatch(obj13);
              c6 = 0;
            }
            c8 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp41) {
          closure_5 = tmp41;
          if (0 === c6) {
            c8 = 3;
            throw tmp41;
          } else {
            c7 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _getCategories() {
  let constants;
  let locale;
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let obj6;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let body;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            body = undefined;
            const _Date = Date;
            const timestamp = Date.now();
            lastFetchTimeMs = lastFetchTimeMs.getLastFetchTimeMs();
            const HTTP = require("HTTPUtils").HTTP;
            const request = { url: constants.APPLICATION_DIRECTORY_CATEGORIES, query: obj4, rejectWithError: obj6.rejectWithMigratedError() };
            obj4 = { locale: locale.locale };
            const get = HTTP.get;
            obj6 = require("HTTPUtils");
            c2 = 1;
            c3 = 1;
            const obj5 = { value: get(request), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          body = value;
          const obj8 = { type: "APPLICATION_DIRECTORY_FETCH_CATEGORIES_SUCCESS", categories: body.body };
          obj = closure_129_1(closure_129_2[11]);
          obj.dispatch(obj8);
        }
        c3 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp17) {
        c3 = 3;
        throw tmp17;
      }
    }
  });
  return obj(...arguments);
};
obj = function _getSimilarApplications() {
  obj = _asyncToGenerator(async (applicationId) => {
    let closure_5;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let obj10;
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let fetchState;
        try {
          let closure_7;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp4;
              applicationId = undefined;
              c2 = undefined;
              ({ applicationId: c0, guildId: c1, options: c2 } = closure_0);
              page = undefined;
              closure_4 = undefined;
              fetchState = undefined;
              lastFetchTimeMs = undefined;
              closure_7 = undefined;
              c7 = 1;
              c8 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c7) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                return { value, done: true };
              } else {
                page = c2;
                if (c2 == null) {
                  page = {};
                }
                page = page.page;
                const _Date = Date;
                closure_4 = Date.now();
                const obj7 = { applicationId, guildId: page };
                fetchState = closure_132_13.getFetchState(obj7);
                const obj8 = { applicationId, guildId: page };
                const similarApplications = closure_132_13.getSimilarApplications(obj8);
                lastFetchTimeMs = similarApplications;
                if (similarApplications == null) {
                  lastFetchTimeMs = {};
                }
                lastFetchTimeMs = lastFetchTimeMs.lastFetchTimeMs;
                if (fetchState !== closure_132_14.FETCHING) {
                  const obj9 = { type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS", applicationId, guildId: page, page };
                  const obj6 = closure_132_1(closure_132_2[11]);
                  obj6.dispatch(obj9);
                  c6 = 1;
                  const HTTP = closure_132_0(closure_132_2[13]).HTTP;
                  const request = { url: closure_132_17.APPLICATION_DIRECTORY_SIMILAR(applicationId), query: obj10, rejectWithError: true };
                  const get = HTTP.get;
                  c7 = 3;
                  c8 = 1;
                  obj10 = { guild_id: page, page, locale: closure_132_5.locale };
                  const obj11 = { value: get(request), done: false };
                  return obj11;
                }
              }
            } else if (2 === c7) {
              c6 = 0;
              const obj12 = { type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS_FAILURE", applicationId, guildId: page, page };
              const obj2 = closure_132_1(closure_132_2[11]);
              obj2.dispatch(obj12);
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              return { value, done: true };
            } else {
              closure_7 = value;
              const obj13 = { type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS_SUCCESS", applicationId, guildId: page, similarApplications: closure_7.body.applications, loadId: closure_7.body.load_id, page, totalPages: closure_7.body.num_pages };
              const obj14 = closure_132_1(closure_132_2[11]);
              obj14.dispatch(obj13);
              c6 = 0;
            }
            c8 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp51) {
          fetchState = tmp51;
          if (0 === c6) {
            c8 = 3;
            throw tmp51;
          } else {
            c7 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _search() {
  obj = _asyncToGenerator(async (query) => {
    let closure_4;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let c3;
      let obj10;
      let obj15;
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let guildId;
          let tmp;
          let page;
          let pageSize;
          let categoryId;
          let integrationType;
          let minUserInstallCommandCount;
          let excludeAppsWithCustomInstallUrl;
          let excludeNonEmbeddedApps;
          let closure_12;
          let source;
          let APP_DIRECTORY;
          let fetchState;
          let closure_18;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp4;
              query = undefined;
              guildId = undefined;
              c2 = undefined;
              c3 = undefined;
              ({ query: c0, guildId: c1, options: c2, onSuccessCallback: c3 } = closure_0);
              tmp = undefined;
              page = undefined;
              pageSize = undefined;
              categoryId = undefined;
              integrationType = undefined;
              minUserInstallCommandCount = undefined;
              excludeAppsWithCustomInstallUrl = undefined;
              excludeNonEmbeddedApps = undefined;
              closure_12 = undefined;
              source = undefined;
              APP_DIRECTORY = undefined;
              let closure_15;
              fetchState = undefined;
              lastFetchTimeMs = undefined;
              closure_18 = undefined;
              c7 = 1;
              c8 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c7) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                return { value, done: true };
              } else {
                closure_1 = c2;
                if (c2 == null) {
                  closure_1 = {};
                }
                tmp = closure_1;
                page = tmp.page;
                pageSize = tmp.pageSize;
                categoryId = tmp.categoryId;
                integrationType = tmp.integrationType;
                minUserInstallCommandCount = tmp.minUserInstallCommandCount;
                excludeAppsWithCustomInstallUrl = tmp.excludeAppsWithCustomInstallUrl;
                excludeNonEmbeddedApps = tmp.excludeNonEmbeddedApps;
                closure_12 = tmp.excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand;
                source = tmp.source;
                if (undefined === source) {
                  APP_DIRECTORY = closure_132_0(closure_132_2[14]).SearchAppsRequestSource.APP_DIRECTORY;
                } else {
                  APP_DIRECTORY = source;
                }
                const _Date = Date;
                closure_15 = Date.now();
                const obj7 = { query, guildId, page, pageSize, categoryId, integrationType };
                fetchState = closure_132_11.getFetchState(obj7);
                const obj8 = { query, guildId, page, pageSize, categoryId, integrationType };
                const searchResults = closure_132_11.getSearchResults(obj8);
                lastFetchTimeMs = searchResults;
                if (searchResults == null) {
                  lastFetchTimeMs = {};
                }
                lastFetchTimeMs = lastFetchTimeMs.lastFetchTimeMs;
                if (fetchState !== closure_132_12.FETCHING) {
                  const obj9 = { type: "APPLICATION_DIRECTORY_FETCH_SEARCH", query, guildId, page, pageSize, categoryId, integrationType, minUserInstallCommandCount, excludeAppsWithCustomInstallUrl, excludeNonEmbeddedApps, excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: closure_12, source: APP_DIRECTORY };
                  const obj6 = closure_132_1(closure_132_2[11]);
                  obj6.dispatch(obj9);
                  c6 = 1;
                  const HTTP = closure_132_0(closure_132_2[13]).HTTP;
                  const request = { url: closure_132_17.APPLICATION_DIRECTORY_SEARCH, query: obj10, rejectWithError: true };
                  c7 = 3;
                  c8 = 1;
                  obj10 = { query, guild_id: guildId, page, page_size: pageSize, category_id: categoryId, locale: closure_132_5.locale, integration_type: integrationType, min_user_install_command_count: minUserInstallCommandCount, exclude_apps_with_custom_install_url: excludeAppsWithCustomInstallUrl, exclude_non_embedded_apps: excludeNonEmbeddedApps, exclude_embedded_apps_without_primary_entry_point_app_command: closure_12, source: APP_DIRECTORY };
                  const obj11 = { value: HTTP.get(request), done: false };
                  return obj11;
                }
              }
            } else if (2 === c7) {
              c6 = 0;
              const obj12 = { type: "APPLICATION_DIRECTORY_FETCH_SEARCH_FAILURE", query, guildId, page, pageSize, categoryId, integrationType, minUserInstallCommandCount, excludeAppsWithCustomInstallUrl, excludeNonEmbeddedApps, excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: closure_12, source: APP_DIRECTORY };
              const obj2 = closure_132_1(closure_132_2[11]);
              obj2.dispatch(obj12);
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              return { value, done: true };
            } else {
              closure_18 = value;
              const obj13 = { type: "APPLICATION_DIRECTORY_FETCH_SEARCH_SUCCESS", query, guildId, page, pageSize, categoryId, integrationType, result: obj15, minUserInstallCommandCount, excludeAppsWithCustomInstallUrl, excludeNonEmbeddedApps, excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: closure_12, source: APP_DIRECTORY };
              obj15 = { results: closure_18.body.results, countsByCategory: closure_18.body.counts_by_category, totalCount: closure_18.body.result_count, totalPages: closure_18.body.num_pages, type: closure_18.body.type, loadId: closure_18.body.load_id };
              const obj14 = closure_132_1(closure_132_2[11]);
              obj14.dispatch(obj13);
              if (c3 != null) {
                tmp130(closure_18.body.result_count);
              }
              c6 = 0;
            }
            c8 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp100) {
          closure_5 = tmp100;
          if (0 === c6) {
            c8 = 3;
            throw tmp100;
          } else {
            c7 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchCollections() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let WEB;
    let obj12;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        let closure_2;
        let APPLICATION_DIRECTORY;
        let ACTIVE;
        let fetchState;
        let cache;
        let body;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp;
            let closure_1 = tmp4;
            APPLICATION_DIRECTORY = undefined;
            ACTIVE = undefined;
            let obj5 = closure_0;
            if (closure_0 === undefined) {
              obj5 = {};
            }
            APPLICATION_DIRECTORY = obj5.surface ?? require("ApplicationCollectionSurface").ApplicationCollectionSurface.APPLICATION_DIRECTORY;
            ACTIVE = obj5.activeState ?? require("ApplicationCollectionActiveState").ApplicationCollectionActiveState.ACTIVE;
            closure_2 = undefined;
            let closure_3;
            fetchState = undefined;
            let lastFetchTimeMs;
            cache = undefined;
            body = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_2 = closure_130_4.get("disable_app_collections_cache");
              const _Date = Date;
              closure_3 = Date.now();
              const obj8 = { surface: APPLICATION_DIRECTORY, activeState: ACTIVE };
              fetchState = closure_130_9.getFetchState(obj8);
              const obj9 = { surface: APPLICATION_DIRECTORY, activeState: ACTIVE };
              lastFetchTimeMs = closure_130_9.getLastFetchTimeMs(obj9);
              if (fetchState !== closure_130_10.FETCHING) {
                const tmp26 = !closure_2 && ACTIVE === closure_130_0(closure_130_2[18]).ApplicationCollectionActiveState.ACTIVE;
                cache = tmp26;
                const obj11 = { type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS", surface: APPLICATION_DIRECTORY, activeState: ACTIVE };
                const obj6 = closure_130_1(closure_130_2[11]);
                obj6.dispatch(obj11);
                c4 = 1;
                const HTTP = closure_130_0(closure_130_2[13]).HTTP;
                const request = { url: closure_130_17.APPLICATION_DIRECTORY_COLLECTIONS, query: obj12, rejectWithError: true };
                obj12 = { surface: APPLICATION_DIRECTORY, active_state: ACTIVE, platform: WEB, locale: closure_130_5.locale, cache };
                const get = HTTP.get;
                const obj10 = closure_130_0(closure_130_2[15]);
                if (obj10.isAndroid()) {
                  WEB = tmp52(tmp53[16]).ApplicationCollectionPlatforms.ANDROID;
                } else {
                  const tmp52Result = closure_130_0(closure_130_2[15]);
                  const isIOSResult = tmp52Result.isIOS();
                  const ApplicationCollectionPlatforms = closure_130_0(closure_130_2[16]).ApplicationCollectionPlatforms;
                  if (isIOSResult) {
                    WEB = ApplicationCollectionPlatforms.IOS;
                  } else {
                    WEB = ApplicationCollectionPlatforms.WEB;
                  }
                }
                c5 = 3;
                c6 = 1;
                const obj13 = { value: get(request), done: false };
                return obj13;
              }
            }
          } else if (2 === c5) {
            c4 = 0;
            const obj14 = { type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS_FAILURE", surface: APPLICATION_DIRECTORY, activeState: ACTIVE };
            const obj4 = closure_130_1(closure_130_2[11]);
            obj4.dispatch(obj14);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else {
            body = value;
            const obj16 = { type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS_SUCCESS", collections: body.body, surface: APPLICATION_DIRECTORY, activeState: ACTIVE };
            obj = closure_130_1(closure_130_2[11]);
            obj.dispatch(obj16);
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp66) {
        closure_3 = tmp66;
        if (0 === c4) {
          c6 = 3;
          throw tmp66;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchIntegrationApplicationIdsForMyGuilds() {
  let constants;
  let constants2;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_2;
    let obj7;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let body;
        let closure_1;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            body = undefined;
            closure_1 = undefined;
            const _Date = Date;
            const timestamp = Date.now();
            const fetchState = MyGuildApplicationsStore.getFetchState();
            const lastFetchTimeMs = MyGuildApplicationsStore.getLastFetchTimeMs();
            const nextFetchRetryTimeMs = MyGuildApplicationsStore.getNextFetchRetryTimeMs();
            if (fetchState !== constants.FETCHING) {
              if (null == lastFetchTimeMs) {
                const obj5 = Dispatcher;
                obj5.dispatch({ type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS" });
                c3 = 1;
                const HTTP = require("HTTPUtils").HTTP;
                const obj4 = { url: constants2.INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS, rejectWithError: obj7.rejectWithMigratedError() };
                const get = HTTP.get;
                obj7 = require("HTTPUtils");
                c4 = 2;
                c5 = 1;
                const obj6 = { value: get(obj4), done: false };
                return obj6;
              }
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          let status;
          if (tmp32 != null) {
            status = tmp32.status;
          }
          closure_1 = 429 === status;
          let tmp21;
          const dispatch = closure_129_1(closure_129_2[11]).dispatch;
          const tmp19 = closure_129_1(closure_129_2[11]);
          if (closure_1) {
            let retry_after;
            if (tmp32 != null) {
              body = tmp32.body;
              if (body != null) {
                retry_after = body.retry_after;
              }
            }
            tmp21 = retry_after;
          }
          const obj8 = { type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS_FAILURE", retryAfterSeconds: tmp21 };
          dispatch(obj8);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          body = value;
          const obj10 = { type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS_SUCCESS", guildIdToApplicationIds: body.body };
          obj = closure_129_1(closure_129_2[11]);
          obj.dispatch(obj10);
          c3 = 0;
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp32) {
        if (0 === c3) {
          c5 = 3;
          throw tmp32;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
const FetchState = MyGuildApplicationsStore2.FetchState;
const Endpoints = Constants.Endpoints;
let c18 = 600000;
const map = new Map();
let closure_20 = 0;
const map1 = new Map();
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_20 = closure_20 + 1;
  map.clear();
  const item = map1.forEach((item) => clearTimeout(item));
  map1.clear();
});
let result = size.fileFinishedImporting("modules/global_discovery_apps/ApplicationDirectoryActionCreators.tsx");

export function getEmbedApplication(applicationId) {
  let c1;
  let closure_3;
  const f104768 = async (arg0, value) => {
    let obj7;
    let tmp;
    let tmp2;
    let tmp3;
    if (c5 === 2) {
      let num11 = 3;
      let num12 = 3;
      c5 = 3;
      let str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      let tmp45 = value;
      let tmp46 = arg0;
      let tmp47 = tmp2;
      let num13 = 3;
      let num14 = 1;
      let num15 = 0;
      let num16 = 404;
      let num17 = 400;
      let tmp48 = null;
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let status;
          let num = 2;
          c5 = 2;
          let tmp4 = c4;
          if (0 === c4) {
            if (arg0 === 1) {
              let num9 = 3;
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              let num8 = 3;
              c5 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = undefined;
              status = undefined;
              isInvalidApplication = undefined;
              let tmp49 = closure_3;
              let tmp50 = closure_1_20;
              if (closure_3 === closure_1_20) {
                c3 = 1;
                let tmp37 = closure_0;
                let tmp38 = isInvalidApplication;
                let HTTP = closure_0(isInvalidApplication[13]).HTTP;
                let obj5 = { url: closure_1_17.APPLICATION_DIRECTORY_EMBED_APPLICATION(closure_0), timeout: 30000, rejectWithError: obj7.rejectWithMigratedError() };
                let tmp39 = closure_1_17;
                let tmp40 = closure_0;
                let get = HTTP.get;
                let tmp41 = isInvalidApplication;
                obj7 = closure_0(isInvalidApplication[13]);
                c4 = 2;
                let num7 = 1;
                c5 = 1;
                let obj6 = { value: get(obj5), done: false };
                return obj6;
              }
            }
          } else if (1 === tmp4) {
            let tmp13 = closure_0;
            let tmp14 = tmp;
            let tmp15 = isInvalidApplication;
            let tmp16 = isInvalidApplication;
            c3 = 0;
            closure_3 = isInvalidApplication;
            let tmp17 = closure_129_3;
            let tmp18 = closure_1_20;
            if (closure_129_3 !== closure_1_20) {
              let num5 = 3;
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              status = undefined;
              if (tmp15 != null) {
                status = tmp15.status;
              }
              let tmp20 = closure_0;
              let tmp21 = status;
              let tmp22 = 400 === status;
              if (!tmp22) {
                let tmp23 = status;
                tmp22 = 404 === status;
              }
              let tmp24 = tmp;
              isInvalidApplication = tmp22;
              let tmp25 = tmp;
              let tmp26 = isInvalidApplication;
              let obj4 = tmp(isInvalidApplication[11]);
              let obj8 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE", applicationId: closure_129_0, isInvalidApplication };
              let tmp27 = closure_129_0;
              let tmp28 = isInvalidApplication;
              let dispatchResult = obj4.dispatch(obj8);
              let tmp30 = isInvalidApplication;
              if (!tmp30) {
                let tmp31 = tmp;
                tmp30 = closure_129_1;
              }
              if (!tmp30) {
                let tmp32 = closure_0;
                let tmp33 = tmp;
                let tmp34 = closure_129_0;
                let tmp35 = closure_129_2;
                let tmp36 = scheduleEmbedApplicationRetry(closure_129_0, closure_129_2);
              }
            }
          } else if (arg0 === 1) {
            let num4 = 3;
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            let num3 = 3;
            c5 = 3;
            let obj9 = { value, done: true };
            return obj9;
          } else {
            let tmp5 = closure_0;
            let tmp6 = tmp;
            closure_0 = value;
            let tmp7 = closure_129_3;
            let tmp8 = closure_1_20;
            if (closure_129_3 !== closure_1_20) {
              c3 = 0;
              let num2 = 3;
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              let tmp9 = tmp;
              let tmp10 = isInvalidApplication;
              let obj = tmp(isInvalidApplication[11]);
              let obj10 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: closure_0.body };
              let tmp11 = closure_0;
              let dispatchResult1 = obj.dispatch(obj10);
              c3 = 0;
            }
          }
          let num6 = 3;
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp42) {
          let tmp43 = tmp42;
          isInvalidApplication = tmp42;
          let tmp44 = c3;
          if (0 === c3) {
            let num10 = 3;
            c5 = 3;
            throw tmp42;
          } else {
            c4 = 1;
          }
        }
      }
    }
  };
  _require = applicationId;
  importDefault = false;
  const timestamp = Date.now();
  let num = map.get(applicationId);
  obj = map;
  if (num == null) {
    num = 0;
  }
  const obj2 = ApplicationDirectoryApplicationsStore;
  if (ApplicationDirectoryApplicationsStore.getApplicationFetchState(applicationId) !== FetchState.FETCHING) {
    if (!obj2.isInvalidApplication(applicationId)) {
      if (timestamp >= num + c18) {
        const result = obj.set(applicationId, timestamp);
        const obj4 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId };
        const obj3 = require("Dispatcher");
        obj3.dispatch(obj4);
        _asyncToGenerator = closure_20;
        const obj5 = require("codedLinkQueue");
        const result1 = obj5.queueMessageLinkFetch(_asyncToGenerator(f104768));
      }
    }
  }
}
export function getApplication() {
  return obj(...arguments);
}
export function getCategories() {
  return obj(...arguments);
}
export function getSimilarApplications() {
  return obj(...arguments);
}
export function search() {
  return obj(...arguments);
}
export function fetchCollections() {
  return obj(...arguments);
}
export function fetchIntegrationApplicationIdsForMyGuilds() {
  return obj(...arguments);
}
