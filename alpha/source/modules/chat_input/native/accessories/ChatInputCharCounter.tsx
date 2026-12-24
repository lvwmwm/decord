// Module ID: 13867
// Function ID: 13868
// Name: ChatInputCharCounter
// Dependencies: [32, 19, 1392, 1071, 1394, 21, 5398, 575, 504, 2183, 10180, 12934, 5836, 10193, 6116, 1114, 7031, 5925, 8918, 2]

// Module 13867 (ChatInputCharCounter)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import PremiumUpsellUtilsDefault from "PremiumUpsellUtils" /* 10193 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let start;

let c10;
let c9;
let metroImportDefault;
let metroRequire;
let obj2;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ MAX_MESSAGE_LENGTH: metroRequire, UpsellTypes: metroImportDefault } = Constants);
const PremiumUpsellTypes = PremiumConstants.PremiumUpsellTypes;
({ jsx: c9, jsxs: c10 } = Fragment);
let obj = { container: obj2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const unpackModuleId = createStyles.createStyles(obj);
class ChatCounter {
  constructor(onSelectOverflow) {
    let analyticsLocations;
    let c4;
    let c6;
    let currentUser;
    let intl2;
    let items2;
    let items3;
    let items4;
    let items5;
    let items6;
    let maxLength;
    let obj5;
    let str;
    let stringResult;
    let style;
    let tmp12;
    let tmp17Result;
    let tmp22;
    let tmp8;
    ({ style, analyticsLocations } = onSelectOverflow);
    onSelectOverflow = onSelectOverflow.onSelectOverflow;
    let stateFromStores;
    react = undefined;
    let c5;
    c6 = undefined;
    const ref = onSelectOverflow.ref;
    let tmp = closure_11();
    let tmp2 = analyticsLocations;
    let obj = analyticsLocations(stateFromStores[8]);
    const items = [c5];
    stateFromStores = obj.useStateFromStores(items, () => {
      const obj = onSelectOverflow(stateFromStores[9]);
      return obj.canUseIncreasedMessageLength(currentUser.getCurrentUser());
    });
    const tmp5 = onSelectOverflow(stateFromStores[10])();
    _slicedToArray = tmp5;
    let obj2 = analyticsLocations(stateFromStores[11]);
    const charCounterWarningThreshold = obj2.getCharCounterWarningThreshold(tmp5);
    [tmp8, c4] = react.useState(0);
    const diff = tmp8 - tmp5;
    c5 = diff;
    _slicedToArray(react.useState(0), 2);
    const tmp11 = _slicedToArray(react.useState(null), 2);
    [tmp12, c6] = tmp11;
    const imperativeHandle = react.useImperativeHandle(ref, () => ({
      onMessageLengthChanged(length, arg1) {
        let closure_0 = arg1;
        closure_1_4(length);
        const tmp2 = closure_1_6((start) => {
          start = undefined;
          if (start != null) {
            start = start.start;
          }
          let start1;
          if (closure_0 != null) {
            start1 = tmp2.start;
          }
          let tmp4 = tmp2;
          if (start === start1) {
            let end;
            if (start != null) {
              end = start.end;
            }
            let end1;
            if (closure_0 != null) {
              end1 = tmp2.end;
            }
            tmp4 = tmp2;
            if (end === end1) {
              tmp4 = start;
            }
          }
          return tmp4;
        });
      }
    }));
    const items1 = [analyticsLocations, stateFromStores, tmp5, diff, onSelectOverflow];
    const callback = react.useCallback(() => {
      let intl;
      let intl2;
      let obj4;
      let obj7;
      if (onSelectOverflow()) {
        const obj5 = HapticUtils;
        const result = obj5.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
      } else {
        const tmp = stateFromStores;
        if (tmp) {
          if (c5 > 0) {
            const obj2 = { text: intl.string(intl3.t.YSRIqa) };
            const open = ToastActionCreatorsDefault.open;
            ToastActionCreatorsDefault;
            intl = intl3.intl;
            open("premium-message-length-info-toast", obj2);
          } else {
            const obj3 = { text: intl2.formatToPlainString(intl3.t.vcvHa0, obj4) };
            const open2 = ToastActionCreatorsDefault.open;
            ToastActionCreatorsDefault;
            intl2 = intl3.intl;
            obj4 = { maxLength };
            open2("premium-message-length-info-toast", obj3);
          }
        } else {
          const obj6 = { initialUpsellKey: metroImportDefault.LONGER_MESSAGE, analyticsLocations, analyticsProperties: obj7 };
          obj7 = { type: PremiumUpsellTypes.MESSAGE_LENGTH_UPSELL };
          const obj = PremiumUpsellUtilsDefault;
          const result1 = obj.handleShowUpsellAlert(obj6);
        }
      }
    }, items1);
    if (diff > 0) {
      let obj3 = { onPress: callback, style: items2, accessibilityRole: str, accessibilityLabel: stringResult, accessibilityValue: tmp22, children: items3 };
      items2 = [tmp.container, style];
      str = undefined;
      const PressableOpacity3 = tmp2(tmp3[16]).PressableOpacity;
      const tmp20 = closure_10;
      if (null != tmp12) {
        str = "button";
      }
      stringResult = undefined;
      if (null != tmp12) {
        let intl = tmp2(tmp3[15]).intl;
        stringResult = intl.string(tmp2(tmp3[15]).t.YSRIqa);
      }
      tmp22 = undefined;
      if (null != tmp12) {
        let obj4 = { text: intl2.formatToPlainString(tmp2(tmp3[15]).t.fR1cof, obj5) };
        intl2 = tmp2(tmp3[15]).intl;
        obj5 = { remainingCharacters: -diff };
        tmp22 = obj4;
      }
      let obj6 = { color: "text-feedback-critical", lineClamp: 1, variant: "footnote/semibold", children: "-" + diff };
      const tmp24 = globalThis;
      const _HermesInternal = HermesInternal;
      const Text = tmp2(tmp3[17]).Text;
      items3 = [closure_9(Text, obj6), ];
      let tmp23Result = null;
      const tmp23 = closure_9;
      if (!stateFromStores) {
        tmp23Result = tmp23(tmp2(tmp3[18]).NitroWheelIcon, { size: "xs", color: "icon-muted" });
      }
      items3[1] = tmp23Result;
      tmp17Result = tmp20(PressableOpacity3, obj3);
    } else if (diff >= -charCounterWarningThreshold) {
      let obj7 = { onPress: callback, style: items4, children: items5 };
      items4 = [tmp.container, style];
      const PressableOpacity2 = tmp2(tmp3[16]).PressableOpacity;
      const obj8 = { color: "text-default", lineClamp: 1, variant: "footnote/semibold", children: -diff };
      items5 = [closure_9(tmp2(tmp3[17]).Text, obj8), ];
      let tmp18Result = null;
      const tmp17 = closure_10;
      const tmp18 = closure_9;
      if (tmp8 > c6) {
        tmp18Result = tmp18(tmp2(tmp3[18]).NitroWheelIcon, { size: "xs", color: "icon-muted" });
      }
      items5[1] = tmp18Result;
      tmp17Result = tmp17(PressableOpacity2, obj7);
    } else {
      tmp17Result = null;
      if (tmp8 > c6) {
        const obj9 = { onPress: callback, style: items6, children: closure_9(tmp2(stateFromStores[18]).NitroWheelIcon, { size: "xs", color: "icon-muted" }) };
        items6 = [tmp.container, style];
        const PressableOpacity = tmp2(tmp3[16]).PressableOpacity;
        tmp17Result = closure_9(PressableOpacity, obj9);
      }
    }
    return tmp17Result;
  }
}
ChatCounter.displayName = "ChatInputCharCounter";
const memoResult = react.memo(ChatCounter);
let result = size.fileFinishedImporting("modules/chat_input/native/accessories/ChatInputCharCounter.tsx");

export default memoResult;
