// Module ID: 16951
// Function ID: 16952
// Name: ChangeSpendingLimitModal
// Dependencies: [5, 19, 17, 8342, 21, 5242, 575, 8098, 5762, 1113, 2881, 5809, 16952, 5953, 5952, 8042, 8044, 6701, 12349, 5776, 6030, 5761, 6969, 6092, 6884, 12145, 2]
// Exports: default

// Module 16951 (ChangeSpendingLimitModal)
import nativeDefault from "native" /* 575 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import NavigatorHeader from "NavigatorHeader" /* 6884 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8342 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c3;

let StyleSheet;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
function closeChangeSpendingLimitModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_6);
}
function ChangeSpendingLimitScreen(teenId) {
  let Button;
  let _undefined;
  let amountInput;
  let c0;
  let canSave;
  let intl;
  let intl10;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let isOverspending;
  let isSubmitting;
  let items;
  let items1;
  let items3;
  let items5;
  let items6;
  let monthlySpend;
  let obj12;
  let obj14;
  let obj20;
  let obj24;
  let obj26;
  let tmp21;
  let tmp25;
  let tmp8;
  _require = undefined;
  let obj = function _handleSave() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let intl2;
      let v1;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c2;
        try {
          c3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c2 = 1;
              c1 = 2;
              c3 = 1;
              const obj4 = { value: _undefined(), done: false };
              return obj4;
            }
          } else {
            if (1 === tmp4) {
              c2 = 0;
              const presentFailedToast = tmp(c2[14]).presentFailedToast;
              const tmp8 = tmp(c2[14]);
              const intl = tmp(c2[9]).intl;
              presentFailedToast(intl.string(c1(c2[10]).Wu8BK2));
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              const obj5 = { text: intl2.string(c1(c2[10])["2WKfG1"]), variant: "success" };
              const open = c1(c2[13]).open;
              const tmp23 = c1(c2[13]);
              intl2 = tmp(c2[9]).intl;
              open("SPENDING_CONTROLS_CHANGED", obj5);
              const arr = c1(c2[11]);
              arr.pop();
              c2 = 0;
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp15) {
          if (0 === c2) {
            c3 = 3;
            throw tmp15;
          } else {
            c1 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  teenId = teenId.teenId;
  const tmp = closure_9();
  const tmp3 = dependencyMap;
  obj = require("ChangeSpendingLimitFormState");
  const changeSpendingLimitFormState = obj.useChangeSpendingLimitFormState(teenId, closeChangeSpendingLimitModal);
  ({ amountInput, isOverspending, canSave, isSubmitting, monthlySpend, save: c0 } = changeSpendingLimitFormState);
  if (changeSpendingLimitFormState.isLoaded) {
    let obj17;
    let formatPriceResult = null;
    if (null != monthlySpend) {
      formatPriceResult = null;
      if (monthlySpend > 0) {
        const tmp2Result = require("PriceUtils");
        formatPriceResult = tmp2Result.formatPrice(monthlySpend, tmp6);
      }
    }
    const tmp16 = amountInput.length > 0;
    const ModalScreen2 = tmp2(8042).ModalScreen;
    const ModalContent2 = tmp2(8044).ModalContent;
    let obj2 = { spacing: obj(575).space.PX_16, children: items };
    const Stack = tmp2(5761).Stack;
    let obj3 = { variant: "body-sm/normal", children: intl2.string(obj(2881).IFguF2) };
    const Text = tmp2(5762).Text;
    intl2 = tmp2(1113).intl;
    items = [closure_7(Text, obj3), ];
    let obj4 = { spacing: obj(575).space.PX_8, children: items1 };
    const Stack2 = tmp2(5761).Stack;
    let obj5 = { variant: "body-sm/semibold", color: "text-subtle", children: intl3.string(obj(2881)["1fHSu2"]) };
    const Text2 = tmp2(5762).Text;
    intl3 = tmp2(1113).intl;
    items1 = [closure_7(Text2, obj5), , ];
    const obj6 = { accessibilityLabel: intl4.string(obj(2881)["1fHSu2"]), value: amountInput, onChange: tmp5, leadingText: tmp21, placeholder: intl5.string(obj(2881).DjSv82), keyboardType: "number-pad", clearable: true };
    const TextInput = tmp2(6969).TextInput;
    intl4 = tmp2(1113).intl;
    tmp21 = undefined;
    if (tmp16) {
      tmp21 = tmp7;
    }
    intl5 = tmp2(1113).intl;
    const items2 = [tmp18(TextInput, obj6), ];
    let tmp18Result = null;
    if (isOverspending) {
      const obj7 = { style: tmp.warningOverlay, pointerEvents: "none" };
      tmp18Result = tmp18(tmp20, obj7);
    }
    const obj8 = { children: items2 };
    items2[1] = tmp18Result;
    items1[1] = closure_8(closure_5, obj8);
    let tmp23 = null;
    if (null != formatPriceResult) {
      let tmp18Result1;
      if (isOverspending) {
        const obj9 = { style: tmp.warningRow, children: items3 };
        const obj10 = { size: "xs", color: obj(575).colors.ICON_FEEDBACK_WARNING };
        const WarningIcon = tmp2(8098).WarningIcon;
        items3 = [tmp18(WarningIcon, obj10), ];
        const obj11 = { variant: "body-sm/normal", style: tmp.warningText, children: intl7.formatToPlainString(obj(2881).Tk6x4X, obj12) };
        const Text4 = tmp2(5762).Text;
        intl7 = tmp2(1113).intl;
        obj12 = { amount: formatPriceResult, date: tmp9 };
        items3[1] = closure_7(Text4, obj11);
        tmp18Result1 = tmp17(tmp20, obj9);
      } else {
        const obj13 = { variant: "body-sm/normal", color: "text-muted", children: intl6.formatToPlainString(obj(2881).pfAlRY, obj14) };
        const Text3 = tmp2(5762).Text;
        intl6 = tmp2(1113).intl;
        obj14 = { amount: formatPriceResult };
        tmp18Result1 = tmp18(Text3, obj13);
      }
      tmp23 = tmp18Result1;
    }
    function handleSave() {
      return obj(...arguments);
    }
    items1[2] = tmp23;
    const obj15 = { children: closure_8(Stack, obj2) };
    items[1] = closure_8(Stack2, obj4);
    const items4 = [tmp18(ModalContent2, obj15), ];
    const ModalFooter2 = tmp2(12349).ModalFooter;
    const ButtonGroup = tmp2(6092).ButtonGroup;
    const Button2 = tmp2(5776).Button;
    if (tmp8) {
      const obj16 = { variant: "destructive", text: intl9.string(obj(2881).JZDGJ8), onPress: handleSave, disabled: isSubmitting, loading: isSubmitting };
      intl9 = tmp2(1113).intl;
      obj17 = obj16;
    } else {
      obj17 = { text: intl8.string(tmp2(1113).t["R3BPH+"]), onPress: handleSave, disabled: tmp25, loading: isSubmitting };
      intl8 = tmp2(1113).intl;
      tmp25 = !canSave;
      if (canSave) {
        tmp25 = isSubmitting;
      }
    }
    const obj18 = { children: items4 };
    const obj19 = { children: closure_8(ButtonGroup, obj20) };
    obj20 = { children: items5 };
    items5 = [tmp18(Button2, obj17), ];
    const obj21 = { variant: "tertiary", text: intl10.string(require("intl").t["ETE/oC"]), onPress: obj(5809).pop };
    const Button3 = tmp2(5776).Button;
    intl10 = tmp2(1113).intl;
    items5[1] = closure_7(Button3, obj21);
    items4[1] = closure_7(ModalFooter2, obj19);
    return closure_8(ModalScreen2, obj18);
  } else {
    const obj22 = { children: items6 };
    const ModalScreen = tmp2(8042).ModalScreen;
    const obj23 = { children: closure_7(closure_5, obj24) };
    obj24 = { style: tmp.loading, children: closure_7(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {}) };
    const ModalContent = tmp2(8044).ModalContent;
    items6 = [closure_7(ModalContent, obj23), ];
    const obj25 = { children: closure_7(Button, obj26) };
    const ModalFooter = tmp2(12349).ModalFooter;
    obj26 = { variant: "tertiary", text: intl.string(require("intl").t["ETE/oC"]), onPress: obj(5809).pop };
    Button = tmp2(5776).Button;
    intl = tmp2(1113).intl;
    items6[1] = closure_7(ModalFooter, obj25);
    return closure_8(ModalScreen, obj22);
  }
}
({ View: hasOwnProperty, StyleSheet } = react_native);
let closure_6 = FamilyCenterConstants.CHANGE_SPENDING_LIMIT_MODAL_KEY;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { warningOverlay: obj2, warningRow: obj3, warningText: obj4, loading: obj5 };
obj2 = { borderRadius: nativeDefault.modules.mobile.INPUT_FIELD_RADIUS_LG, borderWidth: 1, borderColor: nativeDefault.colors.ICON_FEEDBACK_WARNING, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { flexDirection: "row", gap: nativeDefault.space.PX_8, alignItems: "flex-start" };
obj4 = { flex: 1, color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
obj5 = { alignItems: "center", justifyContent: "center", paddingVertical: nativeDefault.space.PX_24 };
let closure_9 = createStyles(obj);
const result = size.fileFinishedImporting("modules/parent_tools/native/ChangeSpendingLimitModal.tsx");

export default function ChangeSpendingLimitModal(teenId) {
  let intl;
  teenId = teenId.teenId;
  const items = [teenId];
  const memo = react.useMemo(() => {
    let obj2;
    let obj3;
    let obj = { CHANGE_SPENDING_LIMIT: obj2 };
    obj2 = {
      headerShown: true,
      headerLeft: obj3.getHeaderCloseButton(ModalActionCreatorsDefault.pop),
      headerTitle() {
        let intl;
        const obj = { variant: "body-md/semibold", children: intl.string(closure_1_1(closure_1_2[10]).xMRO6A) };
        const Text = teenId(closure_1_2[8]).Text;
        intl = teenId(closure_1_2[9]).intl;
        return closure_1_7(Text, obj);
      },
      render() {
        const obj = { teenId };
        return closure_2_7(closure_2_11, obj);
      }
    };
    obj3 = NavigatorHeader;
    return obj;
  }, items);
  let obj = { initialRouteName: "CHANGE_SPENDING_LIMIT", screens: memo, headerBackTitle: intl.string(teenId(1113).t["13/7kX"]) };
  const Modal = teenId(12145).Modal;
  intl = teenId(1113).intl;
  return closure_7(Modal, obj);
};
