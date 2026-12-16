// Module ID: 12661
// Function ID: 12662
// Name: GuildDisableCommunication
// Dependencies: [5, 32, 19, 17, 5225, 1071, 21, 1114, 5310, 575, 7423, 11607, 5840, 1259, 12662, 6022, 5926, 5831, 7016, 7019, 7525, 5845, 2]

// Module 12661 (GuildDisableCommunication)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl6 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import Text_Text from "Text/Text" /* 5831 */;
import useMountEffectDefault from "useMountEffect" /* 5840 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import TableRadioGroup2 from "TableRadioGroup" /* 7016 */;
import TableRadioRow2 from "TableRadioRow" /* 7019 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7423 */;
import TextArea2 from "TextArea" /* 7525 */;
import useSafeAreaAvoidingInputsDefault from "useSafeAreaAvoidingInputs" /* 11607 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildDisableCommunicationConstants from "GuildDisableCommunicationConstants" /* 5225 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c2;

let DisableCommunicationDuration;
let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj3;
let obj4;
let obj5;
let unpackModuleId;
let _slicedToArray = _slicedToArray_mod;
({ View: metroRequire, ScrollView: metroImportDefault } = react_native);
({ DisableCommunicationDuration, GUILD_COMMUNICATION_DISABLED_RESOURCE_LINK: metroImportAll, SET_COMMUNICATION_DISABLED_MODAL_NAME: c9 } = GuildDisableCommunicationConstants);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: unpackModuleId, Fragment: closure_12, jsxs: map1 } = Fragment);
let obj = {
  value: DisableCommunicationDuration.DURATION_60_SEC,
  getLabel() {
    const intl = intl6.intl;
    return intl.formatToPlainString(intl6.t.iruf5E, { minutes: 1 });
  }
};
let items = [
  obj,
  {
    value: DisableCommunicationDuration.DURATION_5_MIN,
    getLabel() {
      const intl = intl6.intl;
      return intl.formatToPlainString(intl6.t.iruf5E, { minutes: 5 });
    }
  },
  {
    value: DisableCommunicationDuration.DURATION_10_MIN,
    getLabel() {
      const intl = intl6.intl;
      return intl.formatToPlainString(intl6.t.iruf5E, { minutes: 10 });
    }
  },
  {
    value: DisableCommunicationDuration.DURATION_1_HOUR,
    getLabel() {
      const intl = intl6.intl;
      return intl.formatToPlainString(intl6.t.LnvrA3, { hours: 1 });
    }
  },
  {
    value: DisableCommunicationDuration.DURATION_1_DAY,
    getLabel() {
      const intl = intl6.intl;
      return intl.formatToPlainString(intl6.t.jzH70Z, { days: 1 });
    }
  },
  {
    value: DisableCommunicationDuration.DURATION_1_WEEK,
    getLabel() {
      const intl = intl6.intl;
      return intl.formatToPlainString(intl6.t.iVZYyl, { weeks: 1 });
    }
  }
];
let createStyles = createStyles_mod;
let obj2 = { container: obj3, reasonTextArea: obj4, buttonContainer: obj5 };
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj4 = { marginVertical: nativeDefault.space.PX_16 };
obj5 = { marginBottom: nativeDefault.space.PX_16 };
let closure_15 = createStyles(obj2);
const memoResult = react.memo(function GuildDisableCommunication(arg0) {
  let Button;
  let _undefined;
  let c3;
  let c4;
  let closure_6;
  let guild_id;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items1;
  let loading;
  let obj11;
  let obj3;
  let obj4;
  let obj6;
  let obj7;
  ({ user: require, guildId: importDefault, onClose: dependencyMap } = arg0);
  c3 = undefined;
  _slicedToArray = undefined;
  loading = undefined;
  closure_6 = undefined;
  let helpdeskArticle = function _handleSubmitButtonPressed() {
    let id;
    let ref;
    let obj = _asyncToGenerator(async (arg0, value) => {
      let closure_1;
      let intl;
      let obj9;
      let user;
      if (c4 === 2) {
        c4 = 3;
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
        try {
          c4 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const tmp50 = loading;
              if (!tmp50) {
                closure_2_6(true);
                c3 = 1;
                const obj6 = tmp(c2[14]);
                c2 = 2;
                c4 = 1;
                const obj4 = { value: obj6.setCommunicationDisabledDuration(guild_id, id.id, closure_1_14[closure_2_3].value, ref.current), done: false };
                return obj4;
              }
            }
          } else if (1 === tmp4) {
            c3 = 0;
            const obj5 = { text: intl.string(user(c2[7]).t.fEptJP), variant: "critical" };
            const open = tmp(c2[15]).open;
            const tmp13 = tmp(c2[15]);
            intl = user(c2[7]).intl;
            open("GUILD_COMMUNICATION_DISABLED_ERROR", obj5);
            closure_129_6(false);
            c4 = 3;
            const obj7 = { value: undefined, done: true };
            return obj7;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c4 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            c3 = 0;
            const open2 = tmp(c2[15]).open;
            const tmp40 = tmp(c2[15]);
            const intl2 = user(c2[7]).intl;
            const formatToPlainString = intl2.formatToPlainString;
            const O9C3Nt = user(c2[7]).t.O9C3Nt;
            const obj10 = tmp(c2[16]);
            const name = obj10.getName(closure_129_1, null, closure_129_0);
            user = name;
            if (name == null) {
              user = "";
            }
            const obj = { text: formatToPlainString(O9C3Nt, obj9), variant: "success" };
            obj9 = { user };
            open2("GUILD_COMMUNICATION_DISABLED_SUCCESS", obj);
            closure_129_2();
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp31) {
          if (0 === c3) {
            c4 = 3;
            throw tmp31;
          } else {
            c2 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = closure_15();
  [c3, c4] = _slicedToArray(loading.useState(0), 2);
  const tmp2 = _slicedToArray(loading.useState(0), 2);
  [loading, closure_6] = loading.useState(false);
  let closure_7 = loading.useRef("");
  const ref = loading.useRef(null);
  const ref1 = loading.useRef(null);
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets;
  helpdeskArticle = { insets, inputs: items, scrollViewRef: ref };
  items = [{ ref: ref1, offset: { type: "toBottom" } }];
  useSafeAreaAvoidingInputsDefault(helpdeskArticle);
  useMountEffectDefault(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { type, guild_id: importDefault, other_user_id: require.id };
    obj.track(AnalyticEvents.OPEN_MODAL, obj2);
  });
  let obj2 = { style: tmp.container, ref, contentContainerStyle: obj3, children: closure_13(closure_12, obj4) };
  obj3 = { paddingHorizontal: nativeDefault.space.PX_12, paddingBottom: insets.bottom };
  obj4 = { children: items1 };
  let obj5 = { style: obj6, variant: "heading-sm/semibold", children: intl.format(intl6.t.Ns83GT, obj7) };
  obj6 = { marginVertical: nativeDefault.space.PX_16 };
  const Text = Text_Text.Text;
  intl = intl6.intl;
  obj7 = { helpdeskArticle };
  items1 = [closure_11(Text, obj5), , , ];
  let obj8 = {
    title: intl2.string(intl6.t["9XsExm"]),
    defaultValue: 0,
    onChange(arg0) {
      _undefined(arg0);
    },
    hasIcons: false,
    children: items.map((getLabel, value) => {
      const obj = { value, label: getLabel.getLabel() };
      const TableRadioRow = TableRadioRow2.TableRadioRow;
      return closure_1_11(TableRadioRow, obj, value);
    })
  };
  const TableRadioGroup = TableRadioGroup2.TableRadioGroup;
  intl2 = intl6.intl;
  items1[1] = closure_11(TableRadioGroup, obj8);
  let obj9 = {
    ref: ref1,
    containerStyle: tmp.reasonTextArea,
    placeholder: intl3.string(intl6.t.GakiH1),
    label: intl4.string(intl6.t.ewHW15),
    maxLength: 512,
    onChange(current) {
      closure_7.current = current;
    }
  };
  const TextArea = TextArea2.TextArea;
  intl3 = intl6.intl;
  intl4 = intl6.intl;
  items1[2] = closure_11(TextArea, obj9);
  let obj10 = { style: tmp.buttonContainer, children: closure_11(Button, obj11) };
  obj11 = {
    variant: "primary",
    text: intl5.string(intl6.t.MlPTIi),
    loading,
    onPress: function handleSubmitButtonPressed() {
      return obj(...arguments);
    }
  };
  Button = components_Button_Button.Button;
  intl5 = intl6.intl;
  items1[3] = closure_11(closure_6, obj10);
  return closure_11(closure_7, obj2);
});
const result = size.fileFinishedImporting("modules/guild_communication_disabled/native/GuildDisableCommunication.tsx");

export default memoResult;
