// Module ID: 16525
// Function ID: 16526
// Name: useWidgetPickerCategories
// Dependencies: [32, 19, 7990, 2174, 5552, 12, 16526, 8045, 7841, 504, 5226, 16502, 7989, 2]
// Exports: default

// Module 16525 (useWidgetPickerCategories)
import useGetOrFetchApplicationsDefault from "useGetOrFetchApplications" /* 7841 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7989 */;
import ApplicationWidgetConfigStatus from "ApplicationWidgetConfigStatus" /* 16502 */;
import useStableAddableWidgetsDefault from "useStableAddableWidgets" /* 16526 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApplicationWidgetConfigStore from "ApplicationWidgetConfigStore" /* 7990 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

let closure_5, dependencyMap, importDefault;

const result = size.fileFinishedImporting("modules/user_profile/hooks/useWidgetPickerCategories.tsx");

export default function useWidgetPickerCategories() {
  let appWidgets;
  let arr;
  let closure_1;
  let closure_2;
  let gameStatsWidgets;
  let mapped;
  let tmp2;
  let obj = mapped(12);
  let tmp = _slicedToArray(obj.partition(useStableAddableWidgetsDefault(), (arg0) => arg0 instanceof mapped(closure_2[7]).ApplicationWidget), 2);
  [arr, tmp2] = tmp;
  mapped = arr.map((applicationId) => applicationId.applicationId);
  const tmp4 = useGetOrFetchApplicationsDefault(mapped);
  let items = [gameStatsWidgets];
  const obj2 = mapped(504);
  importDefault = obj2.useStateFromStoresObject(items, () => {
    const found = mapped.filter((item) => gameStatsWidgets.isHydrated(item));
    return fromEntries(found.map((item) => {
      const items = [item, gameStatsWidgets.getApplication(item)];
      return items;
    }));
  });
  const DeveloperMode = mapped(5226).DeveloperMode;
  dependencyMap = DeveloperMode.useSetting();
  const items1 = [closure_5];
  const obj3 = mapped(504);
  const stateFromStoresObject = obj3.useStateFromStoresObject(items1, () => {
    const obj = { featuredIds: closure_5.getFeaturedApplicationIds(), configs: closure_5.getAllConfigsByApplication() };
    return obj;
  });
  ({ featuredIds: _slicedToArray, configs: react } = stateFromStoresObject);
  const items2 = [appWidgets];
  const obj4 = mapped(504);
  closure_5 = obj4.useStateFromStoresArray(items2, () => appWidgets.getOwnedProjects());
  gameStatsWidgets = [];
  appWidgets = [];
  let closure_8 = false;
  function _loop() {
    const tmp = closure_9;
    let closure_0 = tmp2;
    const hasItem = _slicedToArray.includes(closure_9.applicationId);
    if (null == closure_1[closure_9.applicationId]) {
      if (hasItem) {
        gameStatsWidgets.push(tmp);
      }
      return 0;
    } else {
      if (!hasItem) {
        const tmp5 = closure_8;
        if (!tmp5) {
          closure_8 = tmp4;
        }
        const tmp6 = closure_2;
        if (!tmp6) {
          let status;
          if (react[closure_1[closure_9.applicationId].id] != null) {
            const first = tmp8[0];
            if (first != null) {
              status = first.status;
            }
          }
          if (status !== ApplicationWidgetConfigStatus.ApplicationWidgetConfigStatus.PUBLISHED) {
            return 0;
          }
        }
        if (null != closure_1[closure_9.applicationId].conjureProjectId) {
          if (!closure_5.some((install_scope) => "user" === install_scope.install_scope && install_scope.application_id === id.id)) {
            return 0;
          }
        }
      }
      const arr = closure_1[closure_9.applicationId].hasOfficialGameLink ? gameStatsWidgets : appWidgets;
      arr.push(tmp);
    }
  }
  const iter = arr[Symbol.iterator]();
  while (iter !== undefined) {
    let closure_9 = iter.next();
    let _loopResult = _loop();
    continue;
  }
  const items5 = [closure_8];
  const effect = react.useEffect(() => {
    const tmp = closure_8 && !ConjureProjectStore.hasFetchedOwnedProjects();
    if (tmp) {
      const obj = ConjureActionCreators;
      obj.listMyProjects();
    }
  }, items5);
  return { gameStatsWidgets, appWidgets, interestsWidgets };
};
