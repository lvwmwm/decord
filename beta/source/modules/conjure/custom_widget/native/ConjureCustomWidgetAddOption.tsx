// Module ID: 15797
// Function ID: 15798
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5186, 575, 15790, 9654, 5617, 15792, 8185, 10799, 1113, 4338, 2]
// Exports: default

// Module 15797 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5617 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9654 */;
import MagicWandIcon from "MagicWandIcon" /* 10799 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15790 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 15792 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5186 */;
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
    ({ icon: null, label: intl.string(_modDef4338["5WHmVU"]), subLabel: intl2.string(_modDef4338.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8185).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "secondary" });
    const Icon = tmp2(8185).RowButton.Icon;
    intl = tmp2(1113).intl;
    intl2 = tmp2(1113).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
