// Module ID: 15602
// Function ID: 15603
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5154, 575, 15595, 9618, 5581, 15597, 8149, 10645, 1112, 4356, 2]
// Exports: default

// Module 15602 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4356 from "module_4356" /* 4356 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5581 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9618 */;
import MagicWandIcon from "MagicWandIcon" /* 10645 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15595 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 15597 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5154 */;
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
    ({ icon: null, label: intl.string(_modDef4356["5WHmVU"]), subLabel: intl2.string(_modDef4356.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8149).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "secondary" });
    const Icon = tmp2(8149).RowButton.Icon;
    intl = tmp2(1112).intl;
    intl2 = tmp2(1112).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
