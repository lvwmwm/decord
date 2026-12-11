// Module ID: 15880
// Function ID: 15881
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5238, 575, 15873, 9713, 5668, 15875, 8244, 10864, 1113, 4379, 2]
// Exports: default

// Module 15880 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4379 from "module_4379" /* 4379 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5668 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9713 */;
import MagicWandIcon from "MagicWandIcon" /* 10864 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15873 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 15875 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5238 */;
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
    ({ icon: null, label: intl.string(_modDef4379["5WHmVU"]), subLabel: intl2.string(_modDef4379.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8244).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "default" });
    const Icon = tmp2(8244).RowButton.Icon;
    intl = tmp2(1113).intl;
    intl2 = tmp2(1113).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
