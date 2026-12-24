// Module ID: 16372
// Function ID: 16373
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5396, 575, 16365, 9921, 5832, 16367, 8420, 11141, 1114, 4497, 2]
// Exports: default

// Module 16372 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5832 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9921 */;
import MagicWandIcon from "MagicWandIcon" /* 11141 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 16365 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 16367 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5396 */;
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
    ({ icon: null, label: intl.string(_modDef4497["5WHmVU"]), subLabel: intl2.string(_modDef4497.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8420).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "default" });
    const Icon = tmp2(8420).RowButton.Icon;
    intl = tmp2(1114).intl;
    intl2 = tmp2(1114).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
