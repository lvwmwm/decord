// Module ID: 15029
// Function ID: 15030
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5044, 575, 15022, 11465, 5258, 15024, 8091, 11497, 1112, 4246, 2]
// Exports: default

// Module 15029 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4246 from "module_4246" /* 4246 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5258 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 11465 */;
import MagicWandIcon from "MagicWandIcon" /* 11497 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15022 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 15024 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5044 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const jsx = Fragment.jsx;
const ConjureCustomWidgetAddOption_str = "ConjureCustomWidgetAddOption";
let obj = { container: obj2 };
obj2 = { marginBottom: nativeDefault.space.PX_16 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/custom_widget/native/ConjureCustomWidgetAddOption.tsx");

export default function ConjureCustomWidgetAddOption() {
  let intl;
  let intl2;
  const tmp = closure_7();
  let obj = ConjureCustomWidget;
  const canConjureCustomWidget = obj.useCanConjureCustomWidget(ConjureCustomWidgetAddOption_str);
  let obj2 = ConjureMobileExperiment;
  const isConjureMobileEnabled = obj2.useIsConjureMobileEnabled(canConjureCustomWidget, ConjureCustomWidgetAddOption_str);
  let tmp7 = null;
  if (isConjureMobileEnabled) {
    ({ icon: null, label: intl.string(_modDef4246["5WHmVU"]), subLabel: intl2.string(_modDef4246.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8091).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "secondary" });
    const Icon = tmp2(8091).RowButton.Icon;
    intl = tmp2(1112).intl;
    intl2 = tmp2(1112).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
