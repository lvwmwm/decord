// Module ID: 6946
// Function ID: 6947
// Name: FormCheckbox
// Dependencies: [19, 21, 5310, 575, 1660, 5847, 5324, 6947, 5842, 5848, 2]
// Exports: FormCheckbox

// Module 6946 (FormCheckbox)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1660 from "module_1660" /* 1660 */;
import react2 from "react" /* 5324 */;
import spring_spring from "spring/spring" /* 5842 */;
import IconDefault from "Icon" /* 5847 */;
import springPresets from "springPresets" /* 5848 */;
import AssetRegistryDefault from "AssetRegistry" /* 6947 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

const module_1660 = _mod1660;
let num, num2, num3, obj1, tmp2;

let obj2;
let size;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { checkbox: size, unselected: obj2, selected: { borderColor: nativeDefault.colors.CHECKBOX_BORDER_SELECTED_DEFAULT, backgroundColor: nativeDefault.colors.CHECKBOX_BACKGROUND_SELECTED_DEFAULT }, checkmark: { tintColor: nativeDefault.colors.CHECKBOX_ICON_ACTIVE } };
size = { width: nativeDefault.modules.mobile.CONTROL_CHECKBOX_SIZE_DEFAULT, height: nativeDefault.modules.mobile.CONTROL_CHECKBOX_SIZE_DEFAULT, flexGrow: 0, flexShrink: 0, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.modules.mobile.CONTROL_CHECKBOX_BORDER_RADIUS, borderWidth: nativeDefault.modules.mobile.CONTROL_CHECKBOX_BORDER_WIDTH, borderColor: nativeDefault.colors.CHECKBOX_BORDER_DEFAULT };
createStyles = createStyles.createStyles;
obj2 = { backgroundColor: nativeDefault.colors.CHECKBOX_BACKGROUND_DEFAULT, borderColor: nativeDefault.colors.CHECKBOX_BORDER_DEFAULT };
({ borderColor: nativeDefault.colors.CHECKBOX_BORDER_SELECTED_DEFAULT, backgroundColor: nativeDefault.colors.CHECKBOX_BACKGROUND_SELECTED_DEFAULT });
({ tintColor: nativeDefault.colors.CHECKBOX_ICON_ACTIVE });
let closure_5 = createStyles(obj);
const Icon = module_1660.createAnimatedComponent(IconDefault);
let closure_7 = { code: "(function FormCheckboxNativeTsx1(){let[withSpring,checked,workletSelectedBorderColor,workletUnselectedBorderColor,SUBTLE_SPRING,workletSelectedBackgroundColor,workletUnselectedBackgroundColor]=this.__closure;const defaultAnimation={borderColor:withSpring(checked?workletSelectedBorderColor:workletUnselectedBorderColor,SUBTLE_SPRING,'animate-always'),backgroundColor:withSpring(checked?workletSelectedBackgroundColor:workletUnselectedBackgroundColor,SUBTLE_SPRING,'animate-always')};return defaultAnimation;})" };
let closure_8 = { code: "(function FormCheckboxNativeTsx2(){let[useReducedMotion,withSpring,checked,SUBTLE_SPRING]=this.__closure;const uncheckedScale=useReducedMotion?1:0.5;return{opacity:withSpring(checked?1:0,SUBTLE_SPRING,'animate-always'),transform:[{scale:withSpring(checked?1:uncheckedScale,SUBTLE_SPRING)}]};})" };
size = size_mod;
const result = size.fileFinishedImporting("design/components/Forms/native/FormCheckbox.native.tsx");

export function FormCheckbox(checked) {
  let backgroundColor;
  let backgroundColor2;
  let borderColor;
  let borderColor2;
  let items5;
  let selected;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let unselected;
  checked = checked.checked;
  const tmp = closure_5();
  const tmp3 = dependencyMap;
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  ({ selected, unselected } = closure_5());
  ({ backgroundColor, borderColor } = selected);
  ({ backgroundColor: backgroundColor2, borderColor: borderColor2 } = unselected);
  closure_5();
  let items = [closure_7, , , , , , , ];
  const useAnimatedStyle = _mod1660.useAnimatedStyle;
  _mod1660;
  items[1] = spring_spring.withSpring;
  items[2] = checked;
  items[3] = borderColor;
  items[4] = borderColor2;
  items[5] = springPresets.SUBTLE_SPRING;
  items[6] = backgroundColor;
  items[7] = backgroundColor2;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
  class FormCheckboxNativeTsx1 {
    constructor() {
      tmp = closure_0;
      obj = { borderColor: tmp(closure_1 ? closure_2 : closure_3, closure_4, "animate-always"), backgroundColor: null };
      tmp2 = closure_1;
      tmp3 = closure_4;
      obj.backgroundColor = tmp(tmp2 ? closure_5 : closure_6, tmp3, "animate-always");
      return obj;
    }
  }
  const items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13];
  FormCheckboxNativeTsx1.__closure = items1;
  FormCheckboxNativeTsx1.__workletHash = 7775920428244;
  FormCheckboxNativeTsx1.__initData = tmp6;
  const animatedStyle = useAnimatedStyle(FormCheckboxNativeTsx1);
  const items2 = [closure_8, enabled, , , ];
  const useAnimatedStyle2 = tmp2(1660).useAnimatedStyle;
  _mod1660;
  items2[2] = spring_spring.withSpring;
  items2[3] = checked;
  items2[4] = springPresets.SUBTLE_SPRING;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
  class FormCheckboxNativeTsx2 {
    constructor() {
      num = 0.5;
      if (closure_0) {
        num = 1;
      }
      tmp = closure_1;
      num2 = 0;
      tmp2 = closure_2;
      if (tmp2) {
        num2 = 1;
      }
      obj = { opacity: tmp(num2, closure_3, "animate-always"), transform: null };
      tmp3 = closure_3;
      num3 = 1;
      if (!tmp2) {
        num3 = num;
      }
      obj1 = { scale: tmp(num3, tmp3) };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp17, tmp18, tmp19, tmp20];
  FormCheckboxNativeTsx2.__closure = items3;
  FormCheckboxNativeTsx2.__workletHash = 5917557474474;
  FormCheckboxNativeTsx2.__initData = tmp16;
  const animatedStyle2 = useAnimatedStyle2(FormCheckboxNativeTsx2);
  const items4 = [tmp.checkbox, animatedStyle];
  const obj2 = { source: AssetRegistryDefault, size: IconDefault.Sizes.SMALL_20, style: items5 };
  const View = module_1660.View;
  items5 = [tmp.checkmark, animatedStyle2];
  return <View style={items4}>{null}</View>;
}
