// Module ID: 19503
// Function ID: 19504
// Name: useConjureNativePublishButton
// Dependencies: [19, 5550, 11049, 19504, 19506, 6114, 1509, 19497, 504, 7833, 19508, 2]
// Exports: default

// Module 19503 (useConjureNativePublishButton)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6114 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 11049 */;
import ConjureSafetyHoldSheetDefault from "ConjureSafetyHoldSheet" /* 19504 */;
import ConjurePublishDestinationSheetDefault from "ConjurePublishDestinationSheet" /* 19506 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, navigation;

const CONJURE_NATIVE_PUBLISH_PLATFORM = {
  showPublishBlocked: ConjurePublishBlockedSheetDefault,
  showSafetyHold: ConjureSafetyHoldSheetDefault,
  promptPublishDestination: ConjurePublishDestinationSheetDefault,
  showError(text) {
    const obj = ToastActionCreatorsDefault;
    const obj2 = { text, variant: "critical" };
    return obj.open("CONJURE_PUBLISH_FAILED", obj2);
  },
  showConfirmation(text) {
    const obj = ToastActionCreatorsDefault;
    const obj2 = { text, variant: "success" };
    return obj.open("CONJURE_PUBLISH_SUCCEEDED", obj2);
  }
};
const result = size.fileFinishedImporting("modules/conjure/publish/native/useConjureNativePublishButton.tsx");

export default function useConjureNativePublishButton(arg0, arg1) {
  let closure_0;
  let closure_1;
  let integrationStatusChecked;
  let previewAppId;
  _require = arg0;
  importDefault = arg1;
  let obj = require("useNavigation");
  const tmp = navigation;
  navigation = obj.useNavigation();
  const items = [navigation, arg0, arg1];
  const memo = react.useMemo(() => {
    let guildId;
    let projectId;
    let obj = {
      openAddToServer(entryPoint) {
        const obj = { projectId, guildId, entryPoint };
        return navigation.navigate(projectId(navigation[7]).ConjureScreenScenes.ADD_TO_SERVER, obj);
      }
    };
    const merged = Object.assign(obj);
    return obj;
  }, items);
  const items1 = [ConjureProjectStore];
  const items2 = [arg0];
  const obj2 = require("get initialized");
  const stateFromStoresObject = obj2.useStateFromStoresObject(items1, () => {
    let prop;
    const obj = { integrationStatusChecked: null != ConjureProjectStore.getIntegrationStatus(closure_0), previewAppId: prop };
    const project = ConjureProjectStore.getProject(closure_0);
    prop = undefined;
    if (project != null) {
      prop = project.preview_application_id;
    }
    if (prop == null) {
      prop = null;
    }
    return obj;
  }, items2);
  ({ integrationStatusChecked, previewAppId } = stateFromStoresObject);
  const useApplication = require("ApplicationActionCreators").useApplication;
  require("ApplicationActionCreators");
  const isLoading = useApplication(previewAppId).isLoading;
  let tmp7 = !integrationStatusChecked;
  const tmp6 = require("useConjurePublishButton");
  if (integrationStatusChecked) {
    tmp7 = isLoading;
  }
  return tmp6(arg0, arg1, tmp7, memo);
};
export { CONJURE_NATIVE_PUBLISH_PLATFORM };
