// Module ID: 16021
// Function ID: 16022
// Name: ConjureCustomWidgetAddOption
// Dependencies: [19, 17, 21, 5310, 575, 16014, 9809, 5740, 16016, 8327, 10971, 1114, 4451, 2]
// Exports: default

// Module 16021 (ConjureCustomWidgetAddOption)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5740 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9809 */;
import MagicWandIcon from "MagicWandIcon" /* 10971 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 16014 */;
import ConjureCustomWidgetSheet from "ConjureCustomWidgetSheet" /* 16016 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5310 */;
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
    ({ icon: null, label: intl.string(_modDef4451["5WHmVU"]), subLabel: intl2.string(_modDef4451.yI85oV), onPress: tmp6 });
    const RowButton = tmp2(8327).RowButton;
    ({ IconComponent: MagicWandIcon.MagicWandIcon, variant: "default" });
    const Icon = tmp2(8327).RowButton.Icon;
    intl = tmp2(1114).intl;
    intl2 = tmp2(1114).intl;
    tmp7 = <View style={tmp.container}>{null}</View>;
  }
  return tmp7;
};
