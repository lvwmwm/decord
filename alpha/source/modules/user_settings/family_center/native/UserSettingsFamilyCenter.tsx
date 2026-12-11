// Module ID: 16908
// Function ID: 16909
// Name: UserSettingsFamilyCenter
// Dependencies: [19, 17, 8341, 1389, 1071, 1096, 8342, 21, 5761, 1113, 2881, 5251, 575, 6973, 5762, 5776, 8343, 5242, 1506, 7666, 7693, 8340, 16909, 16910, 8404, 563, 16911, 8872, 9281, 16912, 16959, 1258, 5998, 6003, 5771, 16977, 5888, 5909, 572, 9282, 13633, 2]
// Exports: default

// Module 16908 (UserSettingsFamilyCenter)
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AgeGateConstants from "AgeGateConstants" /* 1096 */;
import intl3 from "intl" /* 1113 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import _modDef2881 from "module_2881" /* 2881 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5251 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import AgeGateModalActionCreators from "AgeGateModalActionCreators" /* 5909 */;
import MonitoringAgentDefault from "MonitoringAgent" /* 5998 */;
import MetricEvents from "MetricEvents" /* 6003 */;
import CircleErrorIcon2 from "CircleErrorIcon" /* 6973 */;
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8343 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8341 */;
import UserStore from "UserStore" /* 1389 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8342 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let navigation;

let FamilyCenterSubPages;
let c10;
let closure_14;
let closure_4;
let hasOwnProperty;
let map1;
let obj2;
let obj3;
let unpackModuleId;
function FamilyCenterLoading() {
  const obj = { justify: "center", align: "center", style: closure_18().loadingContainer, children: map1(hasOwnProperty, {}) };
  const Stack = Stack_Stack.Stack;
  return map1(Stack, obj);
}
function FamilyCenterLoadError() {
  let intl2;
  let items1;
  let items2;
  const tmp = closure_18();
  const intl = intl3.intl;
  const stringResult = intl.string(_modDef2881.nGX8Co);
  require = stringResult;
  items = [stringResult];
  const effect = react.useEffect(() => {
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    AccessibilityAnnouncer.announce(require, "assertive");
  }, items);
  let obj = { justify: "center", align: "center", spacing: nativeDefault.space.PX_24, style: tmp.loadErrorContainer, children: items2 };
  const Stack = Stack_Stack.Stack;
  const obj2 = { align: "center", spacing: nativeDefault.space.PX_12, children: items1 };
  const Stack2 = Stack_Stack.Stack;
  const obj3 = { size: "lg", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
  const CircleErrorIcon = CircleErrorIcon2.CircleErrorIcon;
  items1 = [closure_13(CircleErrorIcon, obj3), ];
  const obj4 = { variant: "body-md/medium", color: "text-strong", style: tmp.loadErrorText, children: stringResult };
  items1[1] = closure_13(Text_Text.Text, obj4);
  items2 = [closure_14(Stack2, obj2), ];
  const obj5 = {
    text: intl2.string(intl3.t["7NqTJn"]),
    onPress() {
      const obj = FamilyCenterActionCreatorsDefault;
      return obj.initialPageLoad();
    }
  };
  const Button = components_Button_Button.Button;
  intl2 = intl3.intl;
  items2[1] = closure_13(Button, obj5);
  return closure_14(Stack, obj);
}
function FamilyCenter() {
  let closure_3;
  let familyCenterInitialized;
  let intl;
  let intl2;
  let isLoading;
  let items1;
  let items6;
  let obj11;
  let obj13;
  let obj9;
  let onLayout;
  let ref;
  let setActiveIndex;
  let tmp16Result;
  let tmp28;
  let tmp = closure_18();
  let tmp2 = navigation;
  let obj = navigation(isLoading[18]);
  navigation = obj.useNavigation();
  const tmp6 = familyCenterInitialized(isLoading[19]);
  const analyticsLocations = tmp6(familyCenterInitialized(isLoading[20]).FAMILY_CENTER).analyticsLocations;
  let obj2 = navigation(isLoading[21]);
  const acceptedRequestsCount = obj2.useAcceptedRequestsCount();
  const tmp8 = familyCenterInitialized(isLoading[22])();
  const selectedTab = familyCenterInitialized(isLoading[23])().selectedTab;
  let obj3 = navigation(isLoading[24]);
  const selectedTeenId = obj3.useSelectedTeenId();
  items = [setActiveIndex];
  const obj4 = navigation(isLoading[25]);
  const stateFromStoresObject = obj4.useStateFromStoresObject(items, () => {
    const obj = { familyCenterInitialized: setActiveIndex.getIsInitialized(), isLoading: setActiveIndex.isLoading(), hasLoadFailed: setActiveIndex.hasInitialLoadFailed() };
    return obj;
  });
  familyCenterInitialized = stateFromStoresObject.familyCenterInitialized;
  isLoading = stateFromStoresObject.isLoading;
  const hasLoadFailed = stateFromStoresObject.hasLoadFailed;
  const currentUser = obj9.getCurrentUser();
  react = tmp12;
  let tmp13 = familyCenterInitialized;
  const obj5 = familyCenterInitialized(isLoading[26]);
  const enabled = obj5.useConfig({ location: "family_center_age_gate" }).enabled;
  if (familyCenterInitialized) {
    tmp13 = !isLoading;
  }
  if (tmp13) {
    tmp13 = !hasLoadFailed;
  }
  if (tmp13) {
    tmp13 = null != currentUser;
  }
  if (tmp13) {
    tmp13 = !tmp12;
  }
  if (tmp13) {
    tmp13 = !enabled;
  }
  let closure_4 = tmp13;
  const tmp14 = familyCenterInitialized(isLoading[27])();
  const width = tmp14.width;
  let num = 0;
  ({ ref, onLayout } = tmp14);
  if (undefined !== width) {
    num = width;
  }
  const obj6 = {
    items: items1,
    onPageChange(arg0) {
      const obj = familyCenterInitialized(isLoading[16]);
      return obj.selectTab(items[arg0]);
    },
    pageWidth: num,
    defaultIndex: items.indexOf(selectedTab)
  };
  const obj7 = { label: intl.string(familyCenterInitialized(isLoading[10]).bdBmqy), id: FamilyCenterSubPages.ACTIVITY, page: closure_13(familyCenterInitialized(isLoading[29]), {}) };
  const useSegmentedControlState = tmp2(tmp3[28]).useSegmentedControlState;
  tmp2(isLoading[28]);
  intl = tmp2(tmp3[9]).intl;
  items1 = [obj7, ];
  const obj8 = { label: intl2.string(familyCenterInitialized(isLoading[10])["gVWG+6"]), id: FamilyCenterSubPages.REQUESTS, page: closure_13(familyCenterInitialized(isLoading[30]), {}) };
  intl2 = tmp2(tmp3[9]).intl;
  items1[1] = obj8;
  const segmentedControlState = useSegmentedControlState(obj6);
  const index = items.indexOf(selectedTab);
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items2 = [index, setActiveIndex];
  const effect = react.useEffect(() => {
    if (index >= 0) {
      setActiveIndex(tmp, false);
    }
  }, items2);
  obj9 = { ageGroup: tmp8, numOfAcceptedRequests: acceptedRequestsCount, selectedTab, selectedTeenId };
  ref = react.useRef(obj9);
  const effect1 = react.useEffect(() => {
    ref.current = obj9;
  });
  const items3 = [familyCenterInitialized, null != tmp8];
  const effect2 = react.useEffect(() => {
    let ageGroup;
    let numOfAcceptedRequests;
    let selectedTab;
    let selectedTeenId;
    const tmp = familyCenterInitialized;
    if (tmp) {
      const tmp2 = closure_3;
      if (tmp2) {
        ({ ageGroup, numOfAcceptedRequests, selectedTab, selectedTeenId } = ref.current);
        const obj2 = { is_considered_adult: "adult" === ageGroup, num_of_accepted_links: numOfAcceptedRequests, selected_teen_id: selectedTeenId, initial_page: unpackModuleId[selectedTab], source: constants.SETTINGS };
        const obj = AnalyticsUtilsDefault;
        obj.track(AnalyticEvents.FAMILY_CENTER_VIEWED, obj2);
        const obj3 = { name: MetricEvents.MetricEvents.FAMILY_CENTER_VIEW };
        const increment = MonitoringAgentDefault.increment;
        MonitoringAgentDefault;
        increment(obj3);
      }
    }
  }, items3);
  familyCenterInitialized(isLoading[34])(() => {
    const canRefetchResult = !isLoading && FamilyCenterStore.canRefetch();
    if (canRefetchResult) {
      const obj = FamilyCenterActionCreatorsDefault;
      obj.initialPageLoad();
    }
  });
  familyCenterInitialized(isLoading[35])();
  const tmp2Result2 = tmp2(isLoading[36]);
  const onAgeGroupChange = tmp2Result2.useOnAgeGroupChange(() => {
    const obj = familyCenterInitialized(isLoading[16]);
    return obj.initialPageLoad({ showLoading: false });
  });
  const ref2 = react.useRef(false);
  const items4 = [tmp13];
  const effect3 = react.useEffect(() => {
    const tmp = closure_4 && !ref2.current;
    if (tmp) {
      ref2.current = true;
      const obj = AgeGateModalActionCreators;
      obj.openAgeGateModal(AgeGateSource.FAMILY_CENTER);
    }
  }, items4);
  const items5 = [navigation];
  const effect4 = react.useEffect(() => {
    function handleGateClose(arg0) {
      if (ref.current) {
        tmp2.current = false;
        if (true !== tmp) {
          handleGateClose.goBack();
        }
      }
    }
    let obj = familyCenterInitialized(isLoading[38]);
    const subscription = obj.subscribe("AGE_GATE_MODAL_CLOSE", handleGateClose);
    return () => {
      const obj = DispatcherDefault;
      obj.unsubscribe("AGE_GATE_MODAL_CLOSE", handleGateClose);
    };
  }, items5);
  let tmp16Result2 = null;
  if (!tmp13) {
    const obj10 = { value: analyticsLocations, children: tmp28(closure_4, obj11) };
    obj11 = { style: tmp.container, ref, onLayout, children: items6 };
    const obj12 = { style: tmp.segmentedControlContainer, children: closure_13(tmp2(isLoading[39]).SegmentedControl, obj13) };
    const AnalyticsLocationProvider = tmp2(tmp3[19]).AnalyticsLocationProvider;
    obj13 = { state: segmentedControlState };
    items6 = [closure_13(closure_4, obj12), ];
    const obj14 = { style: tmp.container, children: tmp16Result };
    tmp28 = closure_14;
    if (hasLoadFailed) {
      tmp16Result = tmp16(FamilyCenterLoadError, {});
    } else if (isLoading) {
      tmp16Result = tmp16(FamilyCenterLoading, {});
    } else {
      const obj15 = { state: segmentedControlState };
      tmp16Result = tmp16(tmp2(tmp3[40]).SegmentedControlPages, obj15);
    }
    items6[1] = closure_13(closure_4, obj14);
    tmp16Result2 = tmp16(AnalyticsLocationProvider, obj10);
  }
  return tmp16Result2;
}
let react = react_mod;
({ View: closure_4, ActivityIndicator: hasOwnProperty } = react_native);
const AnalyticEvents = Constants.AnalyticEvents;
const AgeGateSource = AgeGateConstants.AgeGateSource;
({ FamilyCenterPageLocationAnalyticsIds: c10, FamilyCenterSubPageAnalyticsIds: unpackModuleId, FamilyCenterSubPages } = FamilyCenterConstants);
({ jsx: map1, jsxs: closure_14 } = Fragment);
let items = [, ];
({ ACTIVITY: arr[0], REQUESTS: arr[1] } = FamilyCenterSubPages);
let createStyles = createStyles_mod;
let obj = { container: { display: "flex", flex: 1 }, segmentedControlContainer: obj2, loadingContainer: { minHeight: "100%" }, loadErrorContainer: obj3, loadErrorText: { textAlign: "center" } };
obj2 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
let closure_18 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/UserSettingsFamilyCenter.tsx");

export default function FamilyCenterContainer() {
  return map1(FamilyCenter, {});
};
