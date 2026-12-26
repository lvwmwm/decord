// Module ID: 16381
// Function ID: 16382
// Name: UserProfileWidgetAddActionSheet
// Dependencies: [32, 19, 17, 21, 5398, 575, 5925, 1114, 1637, 7161, 16377, 16368, 16378, 9926, 16379, 5834, 7840, 7022, 12432, 4499, 16366, 7113, 16361, 16382, 16356, 9482, 7876, 7817, 11034, 11273, 14066, 2]
// Exports: default

// Module 16381 (UserProfileWidgetAddActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import Text_Text from "Text/Text" /* 5925 */;
import TableRowGroup2 from "TableRowGroup" /* 7113 */;
import BottomSheetModal from "BottomSheetModal" /* 7161 */;
import SegmentedControlState from "SegmentedControlState" /* 9482 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9926 */;
import UserWidgetLimits from "UserWidgetLimits" /* 11034 */;
import Tabs from "Tabs" /* 11273 */;
import SegmentedControlPages from "SegmentedControlPages" /* 14066 */;
import useConjureServerWidgetOffersDefault from "useConjureServerWidgetOffers" /* 16356 */;
import useIsWidgetLimitReachedDefault from "useIsWidgetLimitReached" /* 16361 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 16366 */;
import UserProfileWidgetOptionAddButtonDefault from "UserProfileWidgetOptionAddButton" /* 16368 */;
import useAddProfileWidgetDefault from "useAddProfileWidget" /* 16377 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 16378 */;
import UserProfileWidgetOptionConjureButtonDefault from "UserProfileWidgetOptionConjureButton" /* 16379 */;
import useWidgetPickerCategoriesDefault from "useWidgetPickerCategories" /* 16382 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
function WidgetCategoryEmptyState(tabName) {
  let Text;
  let intl;
  let obj2;
  tabName = tabName.tabName;
  const tmp = closure_9();
  const obj = { style: tmp.categoryEmptyState, children: metroRequire(Text, obj2) };
  obj2 = { variant: "body-md/medium", color: "text-subtle", style: tmp.emptyStateText, children: intl.formatToPlainString(intl7.t.mcdIFp, { tabName }) };
  Text = Text_Text.Text;
  intl = intl7.intl;
  return metroRequire(View, obj);
}
function WidgetOptionsScrollView(children) {
  let items;
  children = children.children;
  const obj = { contentContainerStyle: items, children };
  items = [closure_9().list, ];
  closure_9();
  items[1] = { paddingBottom: useSafeAreaInsetsDefault().bottom };
  return metroRequire(BottomSheetModal.BottomSheetScrollView, obj);
}
function WidgetOptionsList(widgets) {
  let items;
  widgets = widgets.widgets;
  const children = widgets.children;
  let closure_0 = useAddProfileWidgetDefault();
  let obj = { children: items };
  items = [
    widgets.map((widget) => {
      const obj = {
        widget,
        onPress() {
          return widget(widget);
        },
        padding: nativeDefault.space.PX_12
      };
      const tmp = UserProfileWidgetOptionAddButtonDefault;
      return closure_1_6(tmp, obj, widget.getUniqueKey());
    }),
    children
  ];
  return closure_7(WidgetOptionsScrollView, obj);
}
function InterestsOptionsPage(widgets) {
  widgets = widgets.widgets;
  const tabName = widgets.tabName;
  const obj = ConjureCustomWidget;
  const canConjureCustomWidget = obj.useCanConjureCustomWidget(UserProfileWidgetAddActionSheet_str);
  const obj2 = ConjureMobileExperiment;
  let isConjureMobileEnabled = obj2.useIsConjureMobileEnabled(canConjureCustomWidget, UserProfileWidgetAddActionSheet_str);
  if (0 === widgets.length) {
    let tmp7Result;
    if (!isConjureMobileEnabled) {
      const obj3 = { tabName };
      tmp7Result = metroRequire(WidgetCategoryEmptyState, obj3);
    }
    return tmp7Result;
  }
  const obj4 = { widgets, children: isConjureMobileEnabled };
  const tmp8 = WidgetOptionsList;
  if (isConjureMobileEnabled) {
    isConjureMobileEnabled = tmp7(UserProfileWidgetOptionConjureButtonDefault, {});
  }
  tmp7Result = tmp7(tmp8, obj4);
}
function GameStatsOptionsPage(widgets) {
  let tmp4;
  widgets = widgets.widgets;
  if (0 === widgets.length) {
    const obj2 = { tabName: tmp };
    tmp4 = metroRequire(WidgetCategoryEmptyState, obj2);
  } else {
    const obj = { widgets };
    tmp4 = metroRequire(WidgetOptionsList, obj);
  }
  return tmp4;
}
function hideSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet("UserProfileWidgetAddActionSheet");
}
function ServerWidgetOptionRow(widget) {
  let Icon;
  let intl;
  let obj3;
  widget = widget.widget;
  const obj = widget(7840);
  const getOrFetchApplication = obj.useGetOrFetchApplication(widget.applicationId);
  let str;
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  const obj2 = {
    icon: closure_6(Icon, obj3),
    label: str,
    subLabel: intl.formatToPlainString(_modDef4499.ZZywee, { applicationName: str }),
    onPress() {
      return turnOnConjureServerWidgetDefault(widget.applicationId, hideSheet);
    }
  };
  const TableRow = tmp(7022).TableRow;
  obj3 = { IconComponent: widget(12432).CirclePlusIcon };
  Icon = tmp(7022).TableRow.Icon;
  intl = tmp(1114).intl;
  return closure_6(TableRow, obj2);
}
function ServerWidgetsOptionsPage(offers) {
  let tmp4;
  offers = offers.offers;
  if (0 === offers.length) {
    const obj2 = { tabName: tmp };
    tmp4 = metroRequire(WidgetCategoryEmptyState, obj2);
  } else {
    let obj = {
      children: offers.map((widgets) => {
          let guildId;
          let guildName;
          widgets = widgets.widgets;
          ({ guildId, guildName } = widgets);
          let obj = {
            title: guildName,
            hasIcons: true,
            children: widgets.map((widget) => {
              const obj = { widget };
              return closure_1_6(closure_1_16, obj, widget.getUniqueKey());
            })
          };
          const TableRowGroup = TableRowGroup2.TableRowGroup;
          return closure_1_6(TableRowGroup, obj, guildId);
        })
    };
    tmp4 = metroRequire(WidgetOptionsScrollView, obj);
  }
  return tmp4;
}
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const UserProfileWidgetAddActionSheet_str = "UserProfileWidgetAddActionSheet";
let createStyles = createStyles_mod;
let obj = { container: obj2, list: obj3, categoryEmptyState: obj4, widgetLimitState: obj5, emptyStateText: { textAlign: "center" } };
obj2 = { flex: 1, paddingTop: nativeDefault.space.PX_8, marginHorizontal: -nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_32, paddingTop: nativeDefault.space.PX_40, paddingBottom: nativeDefault.space.PX_24 };
obj5 = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_16 };
let closure_9 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetAddActionSheet.tsx");

export default function UserProfileWidgetAddActionSheet() {
  let BottomSheetTitleHeader;
  let PnKwcR;
  let Text;
  let appWidgets;
  let closure_129_0;
  let first;
  let formatToPlainString;
  let gameStatsWidgets;
  let interestsWidgets;
  let intl5;
  let items;
  let items2;
  let items4;
  let items5;
  let obj10;
  let obj12;
  let obj13;
  let obj16;
  let obj6;
  let obj8;
  let tmp11;
  let tmp21Result;
  let tmp7;
  const tmp2 = closure_9();
  const tmp5 = useIsWidgetLimitReachedDefault();
  [tmp7, closure_129_0] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  ({ appWidgets, interestsWidgets, gameStatsWidgets } = useWidgetPickerCategoriesDefault());
  useWidgetPickerCategoriesDefault();
  const arr = useConjureServerWidgetOffersDefault();
  [first, tmp11] = react.useState(false);
  let tmp12 = arr.length > 0;
  const obj = react;
  if (tmp12) {
    tmp12 = !first;
  }
  if (tmp12) {
    tmp11(true);
  }
  const intl = intl7.intl;
  const stringResult = intl.string(intl7.t.NpchGq);
  const intl2 = intl7.intl;
  const stringResult1 = intl2.string(intl7.t.EKR8Ps);
  const intl3 = intl7.intl;
  const stringResult2 = intl3.string(intl7.t.PHjkRE);
  const tmp18 = appWidgets.length > 0;
  const intl4 = intl7.intl;
  const stringResult3 = intl4.string(_modDef4499.OUrOHL);
  const obj2 = { pageWidth: tmp7, items };
  const useSegmentedControlState = SegmentedControlState.useSegmentedControlState;
  items = [{ id: "interests", label: stringResult, page: metroRequire(InterestsOptionsPage, { widgets: interestsWidgets, tabName: stringResult }) }, ];
  ({ id: "interests", label: stringResult, page: metroRequire(InterestsOptionsPage, { widgets: interestsWidgets, tabName: stringResult }) });
  items[1] = { id: "gameStats", label: stringResult1, page: metroRequire(GameStatsOptionsPage, { widgets: gameStatsWidgets, tabName: stringResult1 }) };
  ({ id: "gameStats", label: stringResult1, page: metroRequire(GameStatsOptionsPage, { widgets: gameStatsWidgets, tabName: stringResult1 }) });
  if (tmp18) {
    const obj5 = { id: "apps", label: stringResult2, page: metroRequire(WidgetOptionsList, obj6) };
    const items1 = [obj5];
    items2 = items1;
    obj6 = { widgets: appWidgets };
  } else {
    items2 = [];
  }
  const arraySpreadResult = HermesBuiltin.arraySpread(items, items2, 2);
  if (first) {
    const obj7 = { id: "fromYourServers", label: stringResult3, page: metroRequire(ServerWidgetsOptionsPage, obj8) };
    const items3 = [obj7];
    items4 = items3;
    obj8 = { offers: arr, tabName: stringResult3 };
  } else {
    items4 = [];
  }
  HermesBuiltin.arraySpread(items, items4, arraySpreadResult);
  const segmentedControlState = useSegmentedControlState(obj2);
  const callback = obj.useCallback((nativeEvent) => {
    closure_1_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  const obj9 = { header: metroRequire(BottomSheetTitleHeader, obj10), scrollable: true, startExpanded: true, children: tmp21Result };
  const ActionSheet = tmp14(7876).ActionSheet;
  obj10 = { title: intl5.string(intl7.t["grUgR+"]) };
  BottomSheetTitleHeader = tmp14(7817).BottomSheetTitleHeader;
  intl5 = tmp14(1114).intl;
  if (tmp5) {
    const obj11 = { style: tmp2.widgetLimitState, children: metroRequire(Text, obj12) };
    obj12 = { variant: "body-md/medium", color: "text-subtle", style: tmp2.emptyStateText, children: formatToPlainString(PnKwcR, obj13) };
    Text = tmp14(5925).Text;
    const intl6 = tmp14(1114).intl;
    formatToPlainString = intl6.formatToPlainString;
    obj13 = { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH };
    PnKwcR = tmp14(1114).t.PnKwcR;
    tmp21Result = tmp21(View, obj11);
  } else {
    const obj14 = { style: tmp2.container, onLayout: callback, children: items5 };
    const obj15 = { children: metroRequire(Tabs.Tabs, obj16) };
    obj16 = { state: segmentedControlState };
    items5 = [metroRequire(View, obj15), ];
    const obj17 = { state: segmentedControlState, bounces: false };
    items5[1] = metroRequire(SegmentedControlPages.SegmentedControlPages, obj17);
    tmp21Result = metroImportDefault(View, obj14);
  }
  return metroRequire(ActionSheet, obj9);
};
