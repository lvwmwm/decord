// Module ID: 11195
// Function ID: 11196
// Name: GIFPickerNoResults
// Dependencies: [19, 17, 1071, 21, 5242, 575, 11093, 11126, 1113, 5251, 11130, 6995, 1188, 2]

// Module 11195 (GIFPickerNoResults)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import useExpressionPickerInsetsDefault from "useExpressionPickerInsets" /* 11093 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let importDefault;

let obj2;
let obj3;
const ScrollView = react_native.ScrollView;
const GIFPickerResultTypes = Constants.GIFPickerResultTypes;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { emptyStateContainer: { padding: 0, flex: 1 }, emptyStateBody: obj2, emptyStateImage: obj3 };
obj2 = { color: nativeDefault.colors.TEXT_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_8, marginTop: 0 };
let closure_7 = createStyles(obj);
const memoResult = react.memo(function GIFPickerNoResults(inActionSheet) {
  let c1;
  let categoryType;
  let favoritesQuery;
  let stringResult;
  inActionSheet = inActionSheet.inActionSheet;
  importDefault = undefined;
  ({ categoryType, favoritesQuery } = inActionSheet);
  const tmp = closure_7();
  const safeAreaBottomKeyboardAware = useExpressionPickerInsetsDefault({ hasCategories: false }).safeAreaBottomKeyboardAware;
  const items = [safeAreaBottomKeyboardAware];
  const memo = react.useMemo(() => ({ paddingBottom: safeAreaBottomKeyboardAware, flex: 1 }), items);
  const obj2 = safeAreaBottomKeyboardAware(11126);
  const searchEmptySource = obj2.useSearchEmptySource();
  const obj = react;
  if (categoryType === GIFPickerResultTypes.FAVORITES) {
    const intl2 = tmp4(1113).intl;
    stringResult = intl2.string(tmp4(1113).t.ZH4o6l);
  } else {
    const intl = tmp4(1113).intl;
    stringResult = intl.string(tmp4(1113).t["5dX4UM"]);
  }
  importDefault = stringResult;
  const items1 = [stringResult, favoritesQuery];
  const effect = obj.useEffect(() => {
    let closure_0;
    const timeout = setTimeout(() => {
      const AccessibilityAnnouncer = safeAreaBottomKeyboardAware(dependencyMap[9]).AccessibilityAnnouncer;
      return AccessibilityAnnouncer.announce(closure_1_1, "polite");
    }, 1000);
    return () => clearTimeout(closure_0);
  }, items1);
  const tmp4Result = safeAreaBottomKeyboardAware(11130);
  const modalDismissGuardRefreshControl = tmp4Result.useModalDismissGuardRefreshControl();
  if (inActionSheet) {
    let BottomSheetScrollView = tmp4(6995).BottomSheetScrollView;
  } else {
    BottomSheetScrollView = ScrollView;
  }
  let tmp10;
  if (inActionSheet) {
    tmp10 = modalDismissGuardRefreshControl;
  }
  return <BottomSheetScrollView contentContainerStyle={memo} keyboardShouldPersistTaps="always" refreshControl={tmp10}>{null}</BottomSheetScrollView>;
});
const result = size.fileFinishedImporting("modules/gif_picker/native/GIFPickerNoResults.tsx");

export default memoResult;
