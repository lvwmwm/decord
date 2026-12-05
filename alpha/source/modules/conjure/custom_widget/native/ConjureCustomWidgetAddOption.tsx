// Module ID: 15672
// Function ID: 15673
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5218, 575, 15665, 9682, 5645, 15667, 8215, 10713, 1113, 4370, 2]
// Exports: default

// Module 15672 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4370 from "module_4370" /* 4370 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5645 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9682 */;
import MagicWandIcon from "MagicWandIcon" /* 10713 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15665 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 15667 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5218 */;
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
    ({ icon: null, label: intl.string(_modDef4370["5WHmVU"]), subLabel: intl2.string(_modDef4370.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8215).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "secondary" });
    const Icon = tmp2(8215).RowButton.Icon;
    intl = tmp2(1113).intl;
    intl2 = tmp2(1113).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
