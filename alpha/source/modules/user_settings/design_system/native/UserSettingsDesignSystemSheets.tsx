// Module ID: 18461
// Function ID: 18462
// Name: UserSettingsDesignSystemSheets
// Dependencies: [32, 19, 17, 1071, 21, 5396, 575, 5832, 7874, 1114, 5147, 7815, 7788, 5937, 7826, 7109, 7112, 9377, 7875, 5922, 7133, 7876, 11002, 18462, 7022, 5923, 2]
// Exports: default

// Module 18461 (UserSettingsDesignSystemSheets)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef5147 from "module_5147" /* 5147 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import Stack_Stack from "Stack/Stack" /* 5922 */;
import Text_Text from "Text/Text" /* 5923 */;
import components_Button_Button from "components/Button/Button" /* 5937 */;
import Card_Card from "Card/Card" /* 7022 */;
import TextInput_TextInput from "TextInput/TextInput" /* 7133 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7815 */;
import ActionSheet2 from "ActionSheet" /* 7874 */;
import ActionSheetRow from "ActionSheetRow" /* 7876 */;
import PromoSheet2 from "PromoSheet" /* 11002 */;
import _modDef18462 from "module_18462" /* 18462 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
function showDemoScrollingPickerSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(() => Promise.resolve(DemoScrollingPickerSheet), c12);
}
function DemoScrollingPickerSheet() {
  let BottomSheetScrollView;
  let SafeAreaPaddingView;
  let TableRadioGroup;
  let closure_0;
  let closure_1;
  let first;
  let intl;
  let obj2;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  const tmp = closure_10();
  [first, _require] = react.useState();
  const tmp4 = _slicedToArray(react.useState(0), 2);
  importDefault = tmp4[1];
  const tmp5 = closure_11(tmp4[0]);
  const callback = react.useCallback((nativeEvent) => {
    closure_1(nativeEvent.nativeEvent.layout.height);
  }, []);
  let obj = { scrollable: true, scrollableAtStartHeight: true, dismissAccessibilityLabel: intl.string(_modDef5147.VBcSLi), header: closure_8(require("BottomSheetTitleHeader").BottomSheetTitleHeader, { title: "Pick an option" }), footer: closure_8(closure_6, obj2), children: closure_8(BottomSheetScrollView, obj5) };
  const ActionSheet = require("ActionSheet").ActionSheet;
  intl = require("intl").intl;
  obj2 = { style: tmp.scrollingPickerFooter, onLayout: callback, children: closure_8(SafeAreaPaddingView, obj3) };
  obj3 = { bottom: true, children: closure_8(require("components/Button/Button").Button, obj4) };
  SafeAreaPaddingView = require("common/SafeAreaView").SafeAreaPaddingView;
  obj4 = {
    size: "lg",
    text: "Apply",
    disabled: null == first,
    onPress() {
      const obj = closure_1(dependencyMap[7]);
      return obj.hideActionSheet(closure_1_12);
    }
  };
  obj5 = { contentContainerStyle: tmp5.content, children: closure_8(TableRadioGroup, obj6) };
  BottomSheetScrollView = require("Sheet/BottomSheetScrollView").BottomSheetScrollView;
  obj6 = {
    hasIcons: false,
    onChange(arg0) {
      return closure_0(String(arg0));
    },
    accessibilityLabel: "Pick an option",
    children: closure_13.map((value) => {
      const obj = { value, label: value };
      return closure_1_8(closure_0(dependencyMap[16]).TableRadioRow, obj, value);
    })
  };
  TableRadioGroup = require("TableRadioGroup").TableRadioGroup;
  return closure_8(ActionSheet, obj);
}
function DemoActionSheet() {
  let Stack;
  let first;
  let first1;
  let items;
  let items1;
  let items2;
  let obj5;
  let tmp11;
  let tmp12;
  let tmp14;
  let tmp15;
  let tmp16Result;
  let tmp16Result2;
  let tmp19;
  let tmp2;
  let tmp3;
  let tmp6;
  let tmp9;
  [tmp2, tmp3] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  [first, tmp6] = react.useState(false);
  [first1, tmp9] = react.useState("Header title");
  [tmp11, tmp12] = react.useState("Header subtitle");
  let closure_0 = tmp12;
  _slicedToArray(react.useState("Header subtitle"), 2);
  [tmp14, tmp15] = react.useState("Reset");
  let closure_1 = tmp15;
  _slicedToArray(react.useState("Reset"), 2);
  const ActionSheet = ActionSheet2.ActionSheet;
  const obj = { title: first1, subtitle: tmp19, leading: tmp16Result, trailing: tmp16Result2 };
  tmp19 = undefined;
  const BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  if ("" !== tmp11) {
    tmp19 = tmp11;
  }
  tmp16Result = first;
  if (tmp16Result) {
    const obj2 = { onPress: NOOP, label: tmp14 };
    tmp16Result = tmp16(tmp17(9377).ActionSheetHeaderPressableText, obj2);
  }
  tmp16Result2 = tmp2;
  if (tmp16Result2) {
    const obj3 = { onPress: NOOP };
    tmp16Result2 = tmp16(tmp17(7875).ActionSheetCloseButton, obj3);
  }
  const obj4 = { header: metroImportAll(BottomSheetTitleHeader, obj), children: React4(Stack, obj5) };
  obj5 = { spacing: 24, children: items1 };
  Stack = tmp17(5922).Stack;
  const obj6 = { children: items };
  const Stack2 = tmp17(5922).Stack;
  items = [metroImportAll(TextInput_TextInput.TextInput, { value: first1, onChange: tmp9, label: "Title" }), ];
  const obj7 = {
    value: tmp11,
    onChange: tmp12,
    label: "Subtitle",
    maxLength: 100,
    clearable: true,
    onClear() {
      return tmp12("");
    }
  };
  items[1] = metroImportAll(TextInput_TextInput.TextInput, obj7);
  items1 = [React4(Stack2, obj6), , ];
  const obj8 = { hasIcons: false, children: items2 };
  const Group = tmp17(7876).ActionSheetRow.Group;
  items2 = [metroImportAll(ActionSheetRow.ActionSheetSwitchRow, { value: first, onValueChange: tmp6, label: "Show Leading" }), metroImportAll(ActionSheetRow.ActionSheetSwitchRow, { value: tmp2, onValueChange: tmp3, label: "Show Trailing" })];
  items1[1] = React4(Group, obj8);
  const obj9 = {
    value: tmp14,
    onChange: tmp15,
    label: "Leading",
    disabled: !first,
    clearable: true,
    onClear() {
      return tmp15("");
    }
  };
  items1[2] = metroImportAll(TextInput_TextInput.TextInput, obj9);
  return metroImportAll(ActionSheet, obj4);
}
function showDemoPromoSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(() => Promise.resolve(DemoPromoSheet), "promo-sheet-demo");
}
function DemoPromoSheet() {
  let intl;
  let obj3;
  let obj4;
  let tmp;
  let obj = {
    size: "lg",
    onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      return obj.hideActionSheet("promo-sheet-demo");
    },
    text: intl.string(intl2.t.BddRzS)
  };
  const Button = components_Button_Button.Button;
  intl = intl2.intl;
  const obj2 = { graphic: obj3, gradientColor: "purple", title: "Here's a Promo Sheet", description: "You can use this to promote new features, products, or anything else you'd like!", actions: tmp };
  obj3 = { type: "image", src: obj4, aspectRatio: "16/9" };
  obj4 = { uri: _modDef18462 };
  tmp = metroImportAll(Button, obj);
  const PromoSheet = PromoSheet2.PromoSheet;
  return metroImportAll(PromoSheet, obj2);
}
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
const NOOP = Constants.NOOP;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { padding: 16, alignItems: "center" }, scrollingPickerFooter: obj2 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_10 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_11 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: obj2 };
  return obj;
});
let c12 = "scrolling-picker-sheet-demo";
let closure_13 = Array.from({ length: 40 }, (arg0, arg1) => "Option " + arg1 + 1);
const result = size.fileFinishedImporting("modules/user_settings/design_system/native/UserSettingsDesignSystemSheets.tsx");

export default function UserSettingsDesignSystemSheets() {
  let Stack;
  let Stack2;
  let Stack3;
  let items;
  let items1;
  let items2;
  let items3;
  let obj2;
  let obj4;
  let obj7;
  let obj = { contentContainerStyle: closure_10().container, children: React4(Stack, obj2) };
  obj2 = { children: items1 };
  Stack = Stack_Stack.Stack;
  const obj3 = { children: React4(Stack2, obj4) };
  const Card = Card_Card.Card;
  obj4 = { children: items };
  Stack2 = Stack_Stack.Stack;
  items = [metroImportAll(Text_Text.Text, { variant: "body-lg/semibold", children: "Action Sheet with Title Header" }), metroImportAll(Text_Text.Text, { variant: "body-md/medium", color: "text-subtle", children: "An action sheet with a centered title and subtitle, with optional leading and Trailing elements." }), ];
  const obj5 = {
    onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.openLazy(() => Promise.resolve(closure_1_16), "demo-sheet");
    },
    text: "Show Action Sheet"
  };
  items[2] = metroImportAll(components_Button_Button.Button, obj5);
  items1 = [metroImportAll(Card, obj3), , ];
  const obj6 = { children: React4(Stack3, obj7) };
  const Card2 = Card_Card.Card;
  obj7 = { children: items2 };
  Stack3 = Stack_Stack.Stack;
  items2 = [metroImportAll(Text_Text.Text, { variant: "body-lg/semibold", children: "Promo Sheet" }), metroImportAll(Text_Text.Text, { variant: "body-md/medium", color: "text-subtle", children: "A sheet with an illustration, title, description, and actions." }), ];
  const obj8 = { onPress: showDemoPromoSheet, text: "Show Promo Sheet" };
  items2[2] = metroImportAll(components_Button_Button.Button, obj8);
  items1[1] = metroImportAll(Card2, obj6);
  const obj9 = { children: items3 };
  const Stack4 = Stack_Stack.Stack;
  items3 = [metroImportAll(Text_Text.Heading, { variant: "body-lg/semibold", children: "Scrolling picker sheet" }), ];
  const obj10 = { onPress: showDemoScrollingPickerSheet, children: metroImportAll(Text_Text.Text, { variant: "body-md/medium", color: "text-subtle", children: "Opens a long list that scrolls at half height. Drag the handle or the title to resize the sheet. Apply stays in view." }) };
  const Card3 = Card_Card.Card;
  items3[1] = metroImportAll(Card3, obj10);
  items1[2] = React4(Stack4, obj9);
  return metroImportAll(hasOwnProperty, obj);
};
