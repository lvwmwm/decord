// Module ID: 16357
// Function ID: 16358
// Name: useAddableWidgets
// Dependencies: [19, 7987, 1392, 8030, 11087, 11088, 5226, 563, 15402, 16006, 16358, 7861, 8019, 8031, 16359, 8028, 1258, 8032, 8029, 2]
// Exports: default

// Module 16357 (useAddableWidgets)
import ApplicationWidgetConfigActions from "ApplicationWidgetConfigActions" /* 8019 */;
import UserProfileWidgetConstants from "UserProfileWidgetConstants" /* 8030 */;
import applicationWidgetSurfaces from "applicationWidgetSurfaces" /* 11087 */;
import react from "react" /* 19 */;
import ApplicationWidgetConfigStore from "ApplicationWidgetConfigStore" /* 7987 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, set;

let tmp;
const ApplicationWidgetConfigSurface = tmp(11088);
function hasAddableApplicationWidgetSurfaces(found) {
  const obj = applicationWidgetSurfaces;
  let result = obj.hasApplicationWidgetCard(found.surfaces);
  if (result) {
    result = null != found.surfaces[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.ADD_WIDGET_PREVIEW];
  }
  return result;
}
const WIDGET_SORT_ORDER = UserProfileWidgetConstants.WIDGET_SORT_ORDER;
let result = size.fileFinishedImporting("modules/user_profile/hooks/useAddableWidgets.tsx");

export default function useAddableWidgets() {
  let closure_0;
  let closure_1;
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.includeDeveloperApps;
  if (flag === undefined) {
    flag = false;
  }
  _require = undefined;
  importDefault = undefined;
  let stateFromStores1;
  let stateFromStores2;
  let stateFromStores3;
  let currentUser;
  let tmp = _require;
  const tmp2 = stateFromStores1;
  const DeveloperMode = require("UserSettings").DeveloperMode;
  const tmp3 = DeveloperMode.useSetting() || flag;
  _require = tmp3;
  let tmpResult = tmp(tmp2[7]);
  let items = [currentUser];
  const stateFromStores = tmpResult.useStateFromStores(items, () => currentUser.getCurrentUser());
  let id;
  const tmp6 = require("useUserProfileWidgets");
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const tmp6Result = tmp6(id);
  importDefault = tmp6Result;
  let items1 = [stateFromStores3];
  const tmpResult5 = tmp(tmp2[7]);
  stateFromStores1 = tmpResult5.useStateFromStores(items1, () => stateFromStores3.getAllConfigsByApplication());
  const items2 = [stateFromStores3];
  const tmpResult6 = tmp(tmp2[7]);
  stateFromStores2 = tmpResult6.useStateFromStores(items2, () => stateFromStores3.getFeaturedApplicationIds());
  const items3 = [stateFromStores3];
  const tmpResult7 = tmp(tmp2[7]);
  stateFromStores3 = tmpResult7.useStateFromStores(items3, () => stateFromStores3.getDeveloperApplicationIds());
  const tmpResult8 = tmp(tmp2[9]);
  const isClipsAvailable = tmpResult8.useIsClipsAvailable();
  const tmp5Result = require("ClipsOnProfileSetterExperiment");
  let obj2 = { location: tmp5(tmp2[11]).USER_PROFILE_MODAL_V2 };
  const tmp13 = tmp5Result.useConfig(obj2).enabled && isClipsAvailable;
  currentUser = tmp13;
  const items4 = [tmp3];
  const effect = stateFromStores2.useEffect(() => {
    const obj = ApplicationWidgetConfigActions;
    const featuredWidgetConfigs = obj.fetchFeaturedWidgetConfigs();
    featuredWidgetConfigs.catch(() => {

    });
    const tmp4 = closure_0;
    if (tmp4) {
      const tmpResult = ApplicationWidgetConfigActions;
      const developerWidgetConfigs = tmpResult.fetchDeveloperWidgetConfigs();
      developerWidgetConfigs.catch(() => {

      });
    }
  }, items4);
  const items5 = [tmp3, stateFromStores1, stateFromStores2, stateFromStores3, tmp6Result, tmp13];
  return stateFromStores2.useMemo(() => {
    let set1;
    let found = set1.filter((item) => item instanceof set(stateFromStores1[13]).ApplicationWidget);
    set = new Set(found.map((applicationId) => applicationId.applicationId));
    set1 = new Set(set1.map((type) => type.type));
    let found1 = WIDGET_SORT_ORDER.filter((item) => {
      const ADDABLE_WIDGET_TYPES = set(stateFromStores1[14]).ADDABLE_WIDGET_TYPES;
      return ADDABLE_WIDGET_TYPES.has(item);
    });
    return found1.flatMap(function(type) {
      if (set(stateFromStores1[15]).WidgetType.APPLICATION === type) {
        const items = [];
        const _Set = Set;
        const arraySpreadResult = HermesBuiltin.arraySpread(items, stateFromStores2, 0);
        const tmp15 = set ? stateFromStores3 : [];
        HermesBuiltin.arraySpread(items, tmp15, arraySpreadResult);
        const self5 = this;
        const self6 = this;
        const _Set1 = new _Set(items);
        const _Object = Object;
        const values = Object.values(closure_1_2);
        const mapped = values.map((item) => item[0]);
        const found = mapped.filter(tmp2(tmp3[16]).isNotNullish);
        const found1 = found.filter((application_id) => _Set1.has(application_id.application_id));
        const found2 = found1.filter((application_id) => !_Set1.has(application_id.application_id));
        const found3 = found2.filter(hasAddableApplicationWidgetSurfaces);
        return found3.map((applicationId) => {
          const obj = { applicationId: applicationId.application_id };
          const applicationWidget = new _Set1(closure_1_2[13]).ApplicationWidget(obj);
          return applicationWidget;
        });
      } else if (set(stateFromStores1[15]).WidgetType.CLIPS_GALLERY === type) {
        const tmp7 = currentUser;
        if (tmp7) {
          let clipsGalleryWidget;
          if (!set1.has(type)) {
            let obj = { clips: [] };
            const self3 = this;
            const self4 = this;
            clipsGalleryWidget = new tmp2(tmp3[17]).ClipsGalleryWidget(obj);
          }
          return clipsGalleryWidget;
        }
        clipsGalleryWidget = [];
      } else {
        let assertNeverResult;
        const tmp2Result = set(stateFromStores1[18]);
        if (tmp2Result.isGameWidgetType(type)) {
          let items1;
          if (set1.has(type)) {
            items1 = [];
          } else {
            const self = this;
            const self2 = this;
            const obj2 = { type, games: [] };
            items1 = new tmp2(tmp3[18]).BaseGameWidget(obj2);
          }
          assertNeverResult = items1;
        } else {
          const tmp2Result2 = set(stateFromStores1[16]);
          assertNeverResult = tmp2Result2.assertNever(type);
        }
        return assertNeverResult;
      }
    });
  }, items5);
};
export { hasAddableApplicationWidgetSurfaces };
