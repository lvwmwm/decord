// Module ID: 11330
// Function ID: 11331
// Name: ConjureModelSettingsSheet
// Dependencies: [32, 19, 17, 8052, 8062, 21, 504, 11331, 11332, 5925, 575, 11333, 5926, 1114, 4499, 7987, 7877, 7818, 7114, 7880, 2]
// Exports: default

// Module 11330 (ConjureModelSettingsSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureAgentHiddenMessages from "conjureAgentHiddenMessages" /* 7987 */;
import conjureModelSettingsConnection from "conjureModelSettingsConnection" /* 11331 */;
import useConjureModelSettingsDraftDefault from "useConjureModelSettingsDraft" /* 11332 */;
import ConjureEffortPickerDefault from "ConjureEffortPicker" /* 11333 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8052 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 8062 */;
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
  const Stack = projectId(5925).Stack;
  items3 = [, ];
  const obj3 = { settings: tmp4, tiers: modelSettings.tiers, choices: modelSettings.choices, disabled: tmp, onChange: tmp5 };
  items3[0] = closure_8(ConjureEffortPickerDefault, obj3);
  const Text = projectId(5926).Text;
  const intl = projectId(1114).intl;
  const string = intl.string;
  const tmp8 = _modDef4499;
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
  let Stack;
  let TableSwitchRow;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let obj3;
  let obj4;
  let obj5;
  let obj7;
  projectId = projectId.projectId;
  let obj = projectId(7987);
  const items = [projectId];
  const conjureAgentHiddenMode = obj.useConjureAgentHiddenMode(projectId);
  const callback = react.useCallback((arg0) => {
    const obj = conjureAgentHiddenMessages;
    return obj.setConjureAgentHiddenMode(projectId, arg0);
  }, items);
  const obj2 = { header: closure_8(BottomSheetTitleHeader, obj3), children: closure_8(View, obj4) };
  const ActionSheet = projectId(7877).ActionSheet;
  obj3 = { title: intl.string(_modDef4499["3E7Yc0"]) };
  BottomSheetTitleHeader = projectId(7818).BottomSheetTitleHeader;
  intl = projectId(1114).intl;
  obj4 = { children: closure_9(Stack, obj5) };
  obj5 = { direction: "vertical", spacing: nativeDefault.space.PX_16, children: items1 };
  Stack = projectId(5925).Stack;
  items1 = [closure_8(ConjureModelSettingsContent, { projectId }), ];
  const obj6 = { hasIcons: false, children: closure_8(TableSwitchRow, obj7) };
  const TableRowGroup = projectId(7114).TableRowGroup;
  obj7 = { label: intl2.string(_modDef4499["GXR2+3"]), subLabel: intl3.string(_modDef4499["6iSAlk"]), value: conjureAgentHiddenMode, onValueChange: callback };
  TableSwitchRow = projectId(7880).TableSwitchRow;
  intl2 = projectId(1114).intl;
  intl3 = projectId(1114).intl;
  items1[1] = closure_8(TableRowGroup, obj6);
  return closure_8(ActionSheet, obj2);
};
export const CONJURE_MODEL_SETTINGS_SHEET_KEY = "ConjureModelSettingsSheet";
export { ConjureModelSettingsContent };
