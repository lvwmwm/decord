// Module ID: 13534
// Function ID: 13535
// Name: ChatInputCharCounter
// Dependencies: [32, 19, 1390, 1071, 1392, 21, 5310, 575, 504, 2181, 10063, 10074, 6022, 1114, 6936, 5831, 8840, 2]

// Module 13534 (ChatInputCharCounter)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1392 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
import PremiumUpsellUtilsDefault from "PremiumUpsellUtils" /* 10074 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let dependencyMap;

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
  constructor(ref) {
    let analyticsLocations;
    let c3;
    let c4;
    let currentUser;
    let items2;
    let items3;
    let items4;
    let items5;
    let items6;
    let maxLength;
    let style;
    let tmp14Result;
    let tmp7;
    ({ style, analyticsLocations } = ref);
    _slicedToArray = undefined;
    react = undefined;
    ref = ref.ref;
    let tmp = closure_11();
    let obj = analyticsLocations(504);
    const items = [UserStore];
    const stateFromStores = obj.useStateFromStores(items, () => {
      const obj = stateFromStores(maxLength[9]);
      return obj.canUseIncreasedMessageLength(currentUser.getCurrentUser());
    });
    const tmp5 = stateFromStores(10063)();
    dependencyMap = tmp5;
    [tmp7, c3] = _slicedToArray(react.useState(0), 2);
    const diff = tmp7 - tmp5;
    const tmp6 = _slicedToArray(react.useState(0), 2);
    react = diff;
    const imperativeHandle = react.useImperativeHandle(ref, () => ({
      onMessageLengthChanged(length) {
        closure_1_3(length);
      }
    }));
    const items1 = [analyticsLocations, stateFromStores, tmp5, diff];
    const callback = react.useCallback(() => {
      let intl;
      let intl2;
      let obj4;
      let obj6;
      const tmp = stateFromStores;
      if (tmp) {
        if (c4 > 0) {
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
        const obj5 = { initialUpsellKey: metroImportDefault.LONGER_MESSAGE, analyticsLocations, analyticsProperties: obj6 };
        obj6 = { type: PremiumUpsellTypes.MESSAGE_LENGTH_UPSELL };
        const obj = PremiumUpsellUtilsDefault;
        const result = obj.handleShowUpsellAlert(obj5);
      }
    }, items1);
    if (diff > 0) {
      let obj2 = { onPress: callback, style: items2, children: items3 };
      items2 = [tmp.container, style];
      const PressableOpacity3 = tmp2(6936).PressableOpacity;
      let obj3 = { color: "text-feedback-critical", lineClamp: 1, variant: "footnote/semibold", children: "-" + diff };
      const tmp19 = globalThis;
      const _HermesInternal = HermesInternal;
      const Text = tmp2(5831).Text;
      items3 = [closure_9(Text, obj3), ];
      let tmp18Result = null;
      const tmp17 = closure_10;
      const tmp18 = closure_9;
      if (!stateFromStores) {
        tmp18Result = tmp18(tmp2(8840).NitroWheelIcon, { size: "xs", color: "icon-muted" });
      }
      items3[1] = tmp18Result;
      tmp14Result = tmp17(PressableOpacity3, obj2);
    } else if (diff >= -tmp5 / 10) {
      let obj4 = { onPress: callback, style: items4, children: items5 };
      items4 = [tmp.container, style];
      const PressableOpacity2 = tmp2(6936).PressableOpacity;
      let obj5 = { color: "text-default", lineClamp: 1, variant: "footnote/semibold", children: -diff };
      items5 = [closure_9(tmp2(5831).Text, obj5), ];
      let tmp15Result = null;
      const tmp14 = closure_10;
      const tmp15 = closure_9;
      if (tmp7 > closure_6) {
        tmp15Result = tmp15(tmp2(8840).NitroWheelIcon, { size: "xs", color: "icon-muted" });
      }
      items5[1] = tmp15Result;
      tmp14Result = tmp14(PressableOpacity2, obj4);
    } else {
      tmp14Result = null;
      if (tmp7 > closure_6) {
        let obj6 = { onPress: callback, style: items6, children: closure_9(tmp2(8840).NitroWheelIcon, { size: "xs", color: "icon-muted" }) };
        items6 = [tmp.container, style];
        const PressableOpacity = tmp2(6936).PressableOpacity;
        tmp14Result = closure_9(PressableOpacity, obj6);
      }
    }
    return tmp14Result;
  }
}
ChatCounter.displayName = "ChatInputCharCounter";
const memoResult = react.memo(ChatCounter);
let result = size.fileFinishedImporting("modules/chat_input/native/accessories/ChatInputCharCounter.tsx");

export default memoResult;
