// Module ID: 16060
// Function ID: 16061
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5315, 575, 16053, 9819, 5755, 16055, 8335, 10981, 1114, 4454, 2]
// Exports: default

// Module 16060 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5755 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9819 */;
import MagicWandIcon from "MagicWandIcon" /* 10981 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 16053 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 16055 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5315 */;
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
    ({ icon: null, label: intl.string(_modDef4454["5WHmVU"]), subLabel: intl2.string(_modDef4454.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8335).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "default" });
    const Icon = tmp2(8335).RowButton.Icon;
    intl = tmp2(1114).intl;
    intl2 = tmp2(1114).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
