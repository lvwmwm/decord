// Module ID: 17363
// Function ID: 17364
// Name: RequestYourDataSetting
// Dependencies: [17, 1392, 8658, 1071, 21, 1261, 7521, 1266, 504, 5314, 17364, 1114, 2178, 12307, 17366, 2]
// Exports: fetchHarvestStatus, useIsHarvestRequestDisabled

// Module 17363 (RequestYourDataSetting)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl3 from "intl" /* 1114 */;
import react_native2 from "react-native" /* 1266 */;
import _modDef2178 from "module_2178" /* 2178 */;
import _slicedToArray from "_slicedToArray" /* 5314 */;
import UserSettingsAccountActionCreators from "UserSettingsAccountActionCreators" /* 7521 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import module_1261 from "module_1261" /* 1261 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let UserSettingsSections;
let hasOwnProperty;
let tmp;
const HarvesterUtils = tmp(17364);
const f115457 = () => currentUser.getCurrentUser();
const f115458 = (harvestRequest) => harvestRequest.harvestRequest;
const f115459 = (isRequesting) => isRequesting.isRequesting;
function useIsHarvestRequestDisabled() {
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, f115457);
  const tmp4 = closure_7(f115458, _slicedToArray.shallow);
  let harvestDisabledResult = closure_7(f115459, _slicedToArray.shallow);
  let tmp6 = null == stateFromStores;
  if (!tmp6) {
    if (!harvestDisabledResult) {
      const tmpResult = HarvesterUtils;
      harvestDisabledResult = tmpResult.harvestDisabled(tmp4, stateFromStores);
    }
    tmp6 = harvestDisabledResult;
  }
  return tmp6;
}
const ActivityIndicator = react_native.ActivityIndicator;
const MobileUserSettings = SettingsConstants.MobileUserSettings;
({ REQUEST_DATA_LIMIT_DAYS: hasOwnProperty, UserSettingsSections } = Constants);
const jsx = Fragment.jsx;
let closure_7 = module_1261.createWithEqualityFn(() => ({ isRequesting: false, harvestRequest: null }));
let obj = {
  useTitle() {
    const intl = intl3.intl;
    return intl.string(intl3.t.XAHCgJ);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  useTrailing: function useHarvestRequestSettingTrailing() {
    let tmp = null;
    if (closure_7((isRequesting) => isRequesting.isRequesting, _slicedToArray.shallow)) {
      tmp = <ActivityIndicator />;
    }
    return tmp;
  },
  useDescription: function useRequestYourDataSettingDescription() {
    const tmp3 = closure_7((harvestRequest) => harvestRequest.harvestRequest, _slicedToArray.shallow);
    const currentUser = UserStore.getCurrentUser();
    if (null == currentUser) {
      return null;
    } else if (currentUser.isStaff()) {
      const intl2 = tmp(1114).intl;
      return intl2.string(intl3.t.ZPQLH2);
    } else if (null == tmp3) {
      return null;
    } else {
      const obj3 = _modDef2178(tmp3.created_at);
      const addResult = obj3.add(hasOwnProperty, "days");
      let formatToPlainStringResult = null;
      if (!addResult.isBefore(_modDef2178())) {
        const intl = tmp(1114).intl;
        const formatToPlainString = intl.formatToPlainString;
        const obj = { date: addResult.format("MMMM Do YYYY") };
        const RNDlV9 = tmp(1114).t.RNDlV9;
        formatToPlainStringResult = formatToPlainString(RNDlV9, obj);
      }
      return formatToPlainStringResult;
    }
  },
  useIsDisabled: useIsHarvestRequestDisabled,
  usePreNavigationAction() {
    let currentUser;
    const items = [UserStore];
    const obj = get_initialized;
    const stateFromStores = obj.useStateFromStores(items, f115457);
    const tmp4 = closure_7(f115458, _slicedToArray.shallow);
    let harvestDisabledResult = closure_7(f115459, _slicedToArray.shallow);
    let tmp6 = null == stateFromStores;
    if (!tmp6) {
      if (!harvestDisabledResult) {
        const tmpResult = HarvesterUtils;
        harvestDisabledResult = tmpResult.harvestDisabled(tmp4, stateFromStores);
      }
      tmp6 = harvestDisabledResult;
    }
    harvestDisabledResult = tmp6;
    return (fn) => {
      let flag = !harvestDisabledResult;
      if (flag) {
        fn();
        flag = true;
      }
      return flag;
    };
  },
  screen: {
    route: UserSettingsSections.REQUEST_DATA,
    getComponent() {
      return require("RequestDataScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/RequestYourDataSetting.tsx");

export default route;
export function fetchHarvestStatus() {
  let state;
  let obj = UserSettingsAccountActionCreators;
  const harvestStatus = obj.getHarvestStatus();
  harvestStatus.then((result) => {
    const body = result;
    let obj = body(closure_2[7]);
    obj.batchUpdates(() => {
      const obj = { isRequesting: false, harvestRequest: body.body };
      state.setState(obj);
    });
  }, () => {
    const obj = react_native2;
    obj.batchUpdates(() => state.setState({ isRequesting: false }));
  });
}
export { useIsHarvestRequestDisabled };
