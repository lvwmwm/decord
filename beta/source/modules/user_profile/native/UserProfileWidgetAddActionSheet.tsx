// Module ID: 15793
// Function ID: 15794
// Name: UserProfileWidgetAddActionSheet
// Dependencies: [32, 19, 17, 21, 5186, 575, 5708, 1113, 1633, 6939, 15789, 15780, 15790, 9654, 15791, 5617, 7616, 6800, 13019, 4338, 15776, 6891, 15773, 15794, 15795, 15767, 9210, 7651, 7595, 14883, 13539, 13542, 2]
// Exports: default

// Module 15793 (UserProfileWidgetAddActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1113 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1633 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import Text_Text from "Text/Text" /* 5708 */;
import TableRowGroup2 from "TableRowGroup" /* 6891 */;
import BottomSheetModal from "BottomSheetModal" /* 6939 */;
import SegmentedControlState from "SegmentedControlState" /* 9210 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9654 */;
import Tabs from "Tabs" /* 13539 */;
import SegmentedControlPages from "SegmentedControlPages" /* 13542 */;
import UserWidgetLimits from "UserWidgetLimits" /* 14883 */;
import useConjureServerWidgetOffersDefault from "useConjureServerWidgetOffers" /* 15767 */;
import useIsWidgetLimitReachedDefault from "useIsWidgetLimitReached" /* 15773 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 15776 */;
import UserProfileWidgetOptionAddButtonDefault from "UserProfileWidgetOptionAddButton" /* 15780 */;
import useAddProfileWidgetDefault from "useAddProfileWidget" /* 15789 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15790 */;
import UserProfileWidgetOptionConjureButtonDefault from "UserProfileWidgetOptionConjureButton" /* 15791 */;
import useStableAddableWidgetsDefault from "useStableAddableWidgets" /* 15794 */;
import UserProfileAddableWidgetCategories from "UserProfileAddableWidgetCategories" /* 15795 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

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
  const obj = { style: tmp.emptyState, children: metroRequire(Text, obj2) };
  obj2 = { variant: "body-md/medium", color: "text-subtle", style: tmp.emptyStateText, children: intl.formatToPlainString(intl6.t.mcdIFp, { tabName }) };
  Text = Text_Text.Text;
  intl = intl6.intl;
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
  const obj = widget(7616);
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
    subLabel: intl.formatToPlainString(_modDef4338.ZZywee, { applicationName: str }),
    onPress() {
      return turnOnConjureServerWidgetDefault(widget.applicationId, hideSheet);
    }
  };
  const TableRow = tmp(6800).TableRow;
  obj3 = { IconComponent: widget(13019).CirclePlusIcon };
  Icon = tmp(6800).TableRow.Icon;
  intl = tmp(1113).intl;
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
let obj = { container: obj2, tabs: obj3, list: obj4, emptyState: obj5, emptyStateText: { textAlign: "center" } };
obj2 = { flex: 1, gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { marginHorizontal: -nativeDefault.space.PX_16 };
obj4 = { gap: nativeDefault.space.PX_12 };
obj5 = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_16 };
let closure_9 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetAddActionSheet.tsx");

export default function UserProfileWidgetAddActionSheet() {
  let BottomSheetTitleHeader;
  let PnKwcR;
  let Text;
  let applicationWidgets;
  let closure_1;
  let first;
  let formatToPlainString;
  let interestsWidgets;
  let intl4;
  let items1;
  let items3;
  let items4;
  let obj10;
  let obj11;
  let obj14;
  let obj6;
  let obj8;
  let tmp12;
  let tmp20Result;
  let tmp7;
  const tmp2 = closure_9();
  let obj = react;
  const tmp5 = useIsWidgetLimitReachedDefault();
  [tmp7, require] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  const tmp8 = useStableAddableWidgetsDefault();
  importDefault = tmp8;
  const items = [tmp8];
  const memo = react.useMemo(() => {
    const obj = UserProfileAddableWidgetCategories;
    return obj.partitionAddableWidgets(closure_1);
  }, items);
  ({ interestsWidgets, applicationWidgets } = memo);
  const arr2 = useConjureServerWidgetOffersDefault();
  [first, tmp12] = react.useState(false);
  const tmp13 = arr2.length > 0 && !first;
  if (tmp13) {
    tmp12(true);
  }
  const intl = intl6.intl;
  const stringResult = intl.string(intl6.t.NpchGq);
  const intl2 = intl6.intl;
  const stringResult1 = intl2.string(intl6.t.EKR8Ps);
  const intl3 = intl6.intl;
  const stringResult2 = intl3.string(_modDef4338.OUrOHL);
  const obj2 = { pageWidth: tmp7, items: items1 };
  const useSegmentedControlState = SegmentedControlState.useSegmentedControlState;
  items1 = [{ id: "interests", label: stringResult, page: closure_6(InterestsOptionsPage, { widgets: interestsWidgets, tabName: stringResult }) }, ];
  ({ id: "interests", label: stringResult, page: closure_6(InterestsOptionsPage, { widgets: interestsWidgets, tabName: stringResult }) });
  items1[1] = { id: "gameStats", label: stringResult1, page: closure_6(GameStatsOptionsPage, { widgets: applicationWidgets, tabName: stringResult1 }) };
  ({ id: "gameStats", label: stringResult1, page: closure_6(GameStatsOptionsPage, { widgets: applicationWidgets, tabName: stringResult1 }) });
  if (first) {
    const obj5 = { id: "fromYourServers", label: stringResult2, page: closure_6(ServerWidgetsOptionsPage, obj6) };
    const items2 = [obj5];
    items3 = items2;
    obj6 = { offers: arr2, tabName: stringResult2 };
  } else {
    items3 = [];
  }
  HermesBuiltin.arraySpread(items1, items3, 2);
  const segmentedControlState = useSegmentedControlState(obj2);
  const callback = obj.useCallback((nativeEvent) => {
    require(nativeEvent.nativeEvent.layout.width);
  }, []);
  const obj7 = { header: closure_6(BottomSheetTitleHeader, obj8), scrollable: true, startExpanded: true, children: tmp20Result };
  const ActionSheet = tmp15(7651).ActionSheet;
  obj8 = { title: intl4.string(intl6.t["grUgR+"]) };
  BottomSheetTitleHeader = tmp15(7595).BottomSheetTitleHeader;
  intl4 = tmp15(1113).intl;
  if (tmp5) {
    const obj9 = { style: tmp2.emptyState, children: closure_6(Text, obj10) };
    obj10 = { variant: "body-md/medium", color: "text-subtle", style: tmp2.emptyStateText, children: formatToPlainString(PnKwcR, obj11) };
    Text = tmp15(5708).Text;
    const intl5 = tmp15(1113).intl;
    formatToPlainString = intl5.formatToPlainString;
    obj11 = { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH };
    PnKwcR = tmp15(1113).t.PnKwcR;
    tmp20Result = tmp20(View, obj9);
  } else {
    const obj12 = { style: tmp2.container, onLayout: callback, children: items4 };
    const obj13 = { style: tmp2.tabs, children: closure_6(Tabs.Tabs, obj14) };
    obj14 = { state: segmentedControlState };
    items4 = [closure_6(View, obj13), ];
    const obj15 = { state: segmentedControlState, bounces: false };
    items4[1] = closure_6(SegmentedControlPages.SegmentedControlPages, obj15);
    tmp20Result = closure_7(View, obj12);
  }
  return closure_6(ActionSheet, obj7);
};
