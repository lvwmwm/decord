// Module ID: 19087
// Function ID: 19088
// Name: ConjurePublishDestinationSheet
// Dependencies: [32, 19, 17, 21, 5244, 575, 1113, 4381, 5671, 7709, 7652, 6946, 6949, 6970, 19088, 5762, 5776, 2]
// Exports: default

// Module 19087 (ConjurePublishDestinationSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
function PublishDestinationSheet(arg0) {
  let app_name_placeholder;
  let closure_3;
  let destinations1;
  let first;
  let intl4;
  let intl5;
  let items;
  let obj2;
  let options;
  let str;
  let tmp16;
  let tmp4;
  let tmp6;
  let value;
  ({ options, onDone: require } = arg0);
  value = undefined;
  str = undefined;
  _slicedToArray = undefined;
  let tmp = closure_10();
  [value, tmp4] = react.useState(options.selected_destination_id);
  [str, tmp6] = react.useState("");
  const intl = require("intl").intl;
  const stringResult = intl.string(value(str[7]).lJrOGW);
  const destinations = options.destinations;
  const found = destinations.find((id) => id.id === first);
  let needs_app_name;
  if (found != null) {
    needs_app_name = found.needs_app_name;
  }
  let tmp13 = true === needs_app_name;
  _slicedToArray = tmp13;
  let obj = {
    header: closure_6(require("BottomSheetTitleHeader").BottomSheetTitleHeader, { title: stringResult }),
    onDismiss() {
      return require(null);
    },
    children: closure_8(tmp16, obj2)
  };
  const ActionSheet = tmp7(tmp8[9]).ActionSheet;
  obj2 = { style: tmp.content, children: items };
  let obj3 = {
    hasIcons: false,
    value,
    onChange: tmp4,
    accessibilityLabel: stringResult,
    children: destinations1.map((label) => {
      const id = label.id;
      return closure_1_6(require("TableRadioRow").TableRadioRow, { value: id, label: label.label }, id);
    })
  };
  destinations1 = options.destinations;
  const TableRadioGroup = tmp7(tmp8[11]).TableRadioGroup;
  items = [closure_6(TableRadioGroup, obj3), , , ];
  let tmp15Result = null;
  tmp16 = View;
  if (tmp13) {
    let app_name_label;
    const TextInput = tmp7(tmp8[13]).TextInput;
    const tmp18 = closure_7;
    if (found != null) {
      app_name_label = found.app_name_label;
    }
    if (app_name_label == null) {
      const intl2 = tmp7(tmp8[6]).intl;
      app_name_label = intl2.string(tmp9(tmp8[7]).tufeL9);
    }
    const obj4 = { label: app_name_label, value: str, onChange: tmp6, placeholder: app_name_placeholder, maxLength: require("conjureExternalAppName").CONJURE_EXTERNAL_APP_NAME_MAX_LENGTH };
    app_name_placeholder = undefined;
    if (found != null) {
      app_name_placeholder = found.app_name_placeholder;
    }
    if (app_name_placeholder == null) {
      app_name_placeholder = tmp7(tmp8[14]).CONJURE_EXTERNAL_APP_NAME_PLACEHOLDER;
    }
    const items1 = [closure_6(TextInput, obj4), ];
    let app_name_hint;
    const Text = tmp7(tmp8[15]).Text;
    if (found != null) {
      app_name_hint = found.app_name_hint;
    }
    if (app_name_hint == null) {
      const intl3 = tmp7(tmp8[6]).intl;
      app_name_hint = intl3.string(tmp9(tmp8[7]).sQiF4T);
    }
    const obj5 = { children: items1 };
    const obj6 = { variant: "body-sm/normal", color: "text-muted", children: app_name_hint };
    items1[1] = closure_6(Text, obj6);
    tmp15Result = tmp15(tmp18, obj5);
  }
  items[1] = tmp15Result;
  const obj7 = {
    variant: "primary",
    text: intl4.string(value(str[7]).zh1Izp),
    disabled: tmp13,
    onPress() {
      let obj;
      const tmp = closure_3;
      if (tmp) {
        obj = { destinationId, externalAppName: str.trim() };
        const obj2 = { destinationId, externalAppName: str.trim() };
      } else {
        obj = { destinationId };
      }
      require(obj);
      const obj3 = ActionSheetActionCreatorsDefault;
      obj3.hideActionSheet(ConjurePublishDestinationSheet);
    }
  };
  const Button = tmp7(tmp8[16]).Button;
  intl4 = tmp7(tmp8[6]).intl;
  if (tmp13) {
    tmp13 = "" === str.trim();
  }
  items[2] = closure_6(Button, obj7);
  const obj8 = {
    variant: "secondary",
    text: intl5.string(value(str[7]).y83r6D),
    onPress() {
      require(null);
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjurePublishDestinationSheet);
    }
  };
  const Button2 = tmp7(tmp8[16]).Button;
  intl5 = tmp7(tmp8[6]).intl;
  items[3] = closure_6(Button2, obj8);
  return closure_6(ActionSheet, obj);
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
const ConjurePublishDestinationSheet = "ConjurePublishDestinationSheet";
let obj = { content: obj2 };
obj2 = { gap: nativeDefault.space.PX_16 };
let closure_10 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishDestinationSheet.tsx");

export default function showConjurePublishDestinationSheet(options) {
  const promise = new Promise((onDone) => {
    let obj2;
    const obj = { key: ConjurePublishDestinationSheet, content: metroRequire(PublishDestinationSheet, obj2) };
    const showActionSheet = ActionSheetActionCreators.showActionSheet;
    obj2 = { options, onDone };
    ActionSheetActionCreators;
    showActionSheet(obj);
  });
  return promise;
};
