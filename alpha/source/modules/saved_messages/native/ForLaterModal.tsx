// Module ID: 11589
// Function ID: 11590
// Name: ForLaterModal
// Dependencies: [19, 17, 21, 5242, 575, 1634, 1113, 11587, 6891, 9084, 1381, 6884, 5809, 11590, 5413, 10613, 5302, 2]
// Exports: default

// Module 11589 (ForLaterModal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import native from "native" /* 5302 */;
import useColorThemeBackgroundDefault from "useColorThemeBackground" /* 5413 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import HeaderShared from "HeaderShared" /* 9084 */;
import ThemedGradientDefault from "ThemedGradient" /* 10613 */;
import ForLaterScreenDefault from "ForLaterScreen" /* 11590 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
function ForLaterModalContent(type) {
  let aUXxzT;
  let items;
  let num;
  let title;
  let tmp4Result2;
  type = type.type;
  _require = undefined;
  const tmp = closure_6();
  const top = useSafeAreaInsetsDefault().top;
  const intl = require("intl").intl;
  const string = intl.string;
  if (type === require("SavedMessagesTypes").SavedMessageSortTypes.REMINDER) {
    aUXxzT = tmp4(1113).t.aUXxzT;
  } else {
    aUXxzT = tmp4(1113).t["2pAkDA"];
  }
  const stringResult = string(aUXxzT);
  _require = stringResult;
  let obj = { style: tmp.modal, children: items };
  const obj3 = {
    title: stringResult,
    headerTitle() {
      const obj = { title };
      return React3(HeaderShared.GenericHeaderTitle, obj);
    },
    headerTitleAlign: "center",
    headerStatusBarHeight: num + nativeDefault.space.PX_8,
    headerLeft: tmp4Result2.getHeaderCloseButton(ModalActionCreatorsDefault.pop),
    headerLeftContainerStyle: null,
    headerRightContainerStyle: null,
    headerStyle: null,
    headerShadowVisible: false
  };
  const Header = tmp4(6891).Header;
  num = 0;
  const tmp4Result = require("PlatformUtils");
  const tmp7 = closure_5;
  const tmp8 = View;
  if (!tmp4Result.isIOS()) {
    num = top;
  }
  ({ headerLeftContainer: obj2.headerLeftContainerStyle, headerRightContainer: obj2.headerRightContainerStyle, header: obj2.headerStyle } = tmp);
  tmp4Result2 = require("NavigatorHeader");
  items = [closure_4(Header, obj3), ];
  const obj4 = { type, onClose: ModalActionCreatorsDefault.pop };
  const tmp2Result = ForLaterScreenDefault;
  items[1] = closure_4(tmp2Result, obj4, type);
  return tmp7(tmp8, obj);
}
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, modal: obj2, header: { backgroundColor: "transparent" }, headerLeftContainer: obj3, headerRightContainer: obj4 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, height: "100%" };
createStyles = createStyles.createStyles;
obj3 = { paddingLeft: nativeDefault.space.PX_16 };
obj4 = { paddingRight: nativeDefault.space.PX_16 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/saved_messages/native/ForLaterModal.tsx");

export default function ForLaterModal(arg0) {
  let items;
  let obj3;
  const obj = { style: closure_6().container, children: items };
  items = [, ];
  const tmp2 = useColorThemeBackgroundDefault();
  items[0] = React3(ThemedGradientDefault, { absolute: true });
  const obj2 = { gradient: tmp2, children: React3(ForLaterModalContent, obj3) };
  obj3 = {};
  const ThemeContextProvider = native.ThemeContextProvider;
  const merged = Object.assign(arg0);
  items[1] = React3(ThemeContextProvider, obj2);
  return hasOwnProperty(View, obj);
};
