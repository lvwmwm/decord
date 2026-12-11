// Module ID: 19133
// Function ID: 19134
// Name: ConjureModelSettingsSheet
// Dependencies: [32, 19, 17, 7858, 7868, 21, 504, 7885, 19134, 5761, 575, 19135, 5762, 1113, 4381, 7708, 7651, 2]
// Exports: default

// Module 19133 (ConjureModelSettingsSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7651 */;
import ActionSheet2 from "ActionSheet" /* 7708 */;
import conjureModelSettingsConnection from "conjureModelSettingsConnection" /* 7885 */;
import useConjureModelSettingsDraftDefault from "useConjureModelSettingsDraft" /* 19134 */;
import ConjureEffortPickerDefault from "ConjureEffortPicker" /* 19135 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7858 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7868 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
class ConjureModelSettingsContent {
  constructor(projectId) {
    projectId = projectId.projectId;
    const items = [ConjureModelSettingsStore];
    const items1 = [projectId];
    const obj = projectId(504);
    const stateFromStores = obj.useStateFromStores(items, () => ConjureModelSettingsStore.getModelSettings(projectId), items1);
    let tmp2 = null;
    if (null != stateFromStores) {
      const obj2 = { projectId, modelSettings: stateFromStores, tierSettings: stateFromStores.tierSettings };
      tmp2 = closure_8(ModelSettingsPicker, obj2);
    }
    return tmp2;
  }
}
function ModelSettingsPicker(projectId) {
  let items3;
  let stringResult;
  let tmp4;
  let tmp5;
  projectId = projectId.projectId;
  const modelSettings = projectId.modelSettings;
  const tierSettings = projectId.tierSettings;
  let obj = projectId(504);
  const items = [ConjureConnectionStore];
  const items1 = [projectId];
  const tmp = "open" !== obj.useStateFromStores(items, () => ConjureConnectionStore.getConnState(projectId), items1);
  const items2 = [projectId];
  const callback = react.useCallback((arg0) => {
    const obj = conjureModelSettingsConnection;
    return obj.sendModelSettings(projectId, arg0);
  }, items2);
  [tmp4, tmp5] = useConjureModelSettingsDraftDefault(tierSettings, callback);
  const obj2 = { direction: "vertical", spacing: nativeDefault.space.PX_16, children: items3 };
  _slicedToArray(useConjureModelSettingsDraftDefault(tierSettings, callback), 2);
  const Stack = projectId(5761).Stack;
  items3 = [, ];
  const obj3 = { settings: tmp4, tiers: modelSettings.tiers, choices: modelSettings.choices, disabled: tmp, onChange: tmp5 };
  items3[0] = closure_8(ConjureEffortPickerDefault, obj3);
  const Text = projectId(5762).Text;
  const intl = projectId(1113).intl;
  const string = intl.string;
  const tmp8 = _modDef4381;
  const tmp6 = closure_9;
  const tmp7 = closure_8;
  if (tmp) {
    stringResult = string(tmp8.GxpdUR);
  } else {
    stringResult = string(tmp8["/rJzr6"]);
  }
  items3[1] = tmp7(Text, { variant: "body-xs/normal", color: "text-muted", children: stringResult });
  return tmp6(Stack, obj2);
}
const View = react_native.View;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/model_settings/native/ConjureModelSettingsSheet.tsx");

export default function ConjureModelSettingsSheet(projectId) {
  let BottomSheetTitleHeader;
  let intl;
  let obj2;
  let obj3;
  projectId = projectId.projectId;
  const obj = { header: metroImportAll(BottomSheetTitleHeader, obj2), children: metroImportAll(View, obj3) };
  const ActionSheet = ActionSheet2.ActionSheet;
  obj2 = { title: intl.string(_modDef4381["3E7Yc0"]) };
  BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  intl = intl2.intl;
  obj3 = { children: metroImportAll(ConjureModelSettingsContent, { projectId }) };
  return metroImportAll(ActionSheet, obj);
};
export const CONJURE_MODEL_SETTINGS_SHEET_KEY = "ConjureModelSettingsSheet";
export { ConjureModelSettingsContent };
