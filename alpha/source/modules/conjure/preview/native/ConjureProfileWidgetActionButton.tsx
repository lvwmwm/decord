// Module ID: 19248
// Function ID: 19249
// Name: ConjureProfileWidgetActionButton
// Dependencies: [19, 17, 5423, 1071, 21, 5244, 575, 19249, 15901, 10873, 5954, 15906, 1113, 4381, 5776, 5762, 504, 2]
// Exports: default

// Module 19248 (ConjureProfileWidgetActionButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import toastUtils from "toastUtils" /* 5954 */;
import openConjureDestination from "openConjureDestination" /* 10873 */;
import useConjureAddWidgetToProfileDefault from "useConjureAddWidgetToProfile" /* 15901 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 15906 */;
import useConjureProfileWidgetActionDefault from "useConjureProfileWidgetAction" /* 19249 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
function ProfileWidgetAction(project) {
  let Button;
  let intl2;
  let intl3;
  let items;
  let obj15;
  let obj7;
  project = project.project;
  const tmp = closure_8();
  const tmp4 = useConjureProfileWidgetActionDefault(project, true);
  let obj = { showToast: toastUtils.showToast, turnOnServerWidget: turnOnConjureServerWidgetDefault };
  const tmp5 = useConjureAddWidgetToProfileDefault;
  const openOwnProfileWidgets = openConjureDestination.openOwnProfileWidgets;
  const tmp5Result = tmp5(project, openOwnProfileWidgets, obj);
  const intl = intl4.intl;
  const stringResult = intl.string(_modDef4381.B6hJQC);
  if ("publish_first" === tmp4) {
    const obj2 = { style: tmp.container, children: items };
    const obj3 = { variant: "primary", size: "sm", text: stringResult, disabled: true, onPress: NOOP };
    items = [metroRequire(components_Button_Button.Button, obj3), ];
    const obj4 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.hint, children: intl3.string(_modDef4381.kDnsfQ) };
    const Text = tmp6(5762).Text;
    intl3 = tmp6(1113).intl;
    items[1] = metroRequire(Text, obj4);
    return metroImportDefault(View, obj2);
  } else if ("add" === tmp4) {
    const obj6 = { style: tmp.container, children: metroRequire(components_Button_Button.Button, obj7) };
    obj7 = { variant: "primary", size: "sm", text: stringResult, loading: null, disabled: null, onPress: null };
    ({ adding: obj5.loading, disabled: obj5.disabled, add: obj5.onPress } = tmp5Result);
    return metroRequire(View, obj6);
  } else if ("open" === tmp4) {
    const obj8 = { style: tmp.container, children: metroRequire(Button, obj15) };
    obj15 = {
      variant: "secondary",
      size: "sm",
      text: intl2.string(_modDef4381["+W6q0F"]),
      onPress() {
          const obj = openConjureDestination;
          return obj.openOwnProfileWidgets();
        }
    };
    Button = tmp6(5776).Button;
    intl2 = tmp6(1113).intl;
    return metroRequire(View, obj8);
  } else {
    return null;
  }
}
const View = react_native.View;
const NOOP = Constants.NOOP;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { container: obj2, hint: { textAlign: "center" } };
obj2 = { marginTop: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureProfileWidgetActionButton.tsx");

export default function ConjureProfileWidgetActionButton(projectId) {
  projectId = projectId.projectId;
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { project: stateFromStores };
    tmp2 = closure_6(ProfileWidgetAction, obj2);
  }
  return tmp2;
};
