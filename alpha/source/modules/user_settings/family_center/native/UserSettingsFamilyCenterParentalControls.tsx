// Module ID: 17263
// Function ID: 17264
// Name: UserSettingsFamilyCenterParentalControls
// Dependencies: [19, 17, 1071, 8445, 21, 5327, 575, 1508, 7762, 7789, 8978, 7459, 17221, 17242, 1114, 2900, 9194, 17264, 17265, 9391, 8447, 7720, 17266, 9392, 13825, 2]
// Exports: default

// Module 17263 (UserSettingsFamilyCenterParentalControls)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef2900 from "module_2900" /* 2900 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8445 */;
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8447 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
({ View: closure_4, ScrollView: hasOwnProperty } = react_native);
const UserSettingsSections = Constants.UserSettingsSections;
const FamilyCenterSubPages = FamilyCenterConstants.FamilyCenterSubPages;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { display: "flex", flex: 1 }, segmentedControlContainer: obj2, content: obj3 };
obj2 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingBottom: nativeDefault.space.PX_16 };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/UserSettingsFamilyCenterParentalControls.tsx");

export default function FamilyCenterParentalControlsSettings() {
  let SafeAreaPaddingView;
  let SafeAreaPaddingView2;
  let closure_2;
  let intl;
  let intl2;
  let items3;
  let obj10;
  let obj12;
  let obj14;
  let obj15;
  let obj16;
  let obj6;
  let obj7;
  let obj8;
  let obj9;
  let onLayout;
  let ref;
  let selectedSubPage;
  let stackNavigation;
  let tmp = closure_10();
  let obj = stackNavigation(1508);
  stackNavigation = obj.useStackNavigation();
  const tmp6 = selectedSubPage(7762);
  const analyticsLocations = tmp6(selectedSubPage(7789).FAMILY_CENTER).analyticsLocations;
  const tmp7 = selectedSubPage(8978)();
  const width = tmp7.width;
  let num = 0;
  ({ ref, onLayout } = tmp7);
  if (undefined !== width) {
    num = width;
  }
  const tmp2Result = stackNavigation(7459);
  const settingNavigationRoute = tmp2Result.useSettingNavigationRoute();
  const params = settingNavigationRoute.params;
  selectedSubPage = undefined;
  if (params != null) {
    selectedSubPage = params.selectedSubPage;
  }
  if (selectedSubPage == null) {
    selectedSubPage = FamilyCenterSubPages.CONTENT_AND_SOCIAL;
  }
  const params2 = settingNavigationRoute.params;
  let autoOpenCreate;
  if (params2 != null) {
    autoOpenCreate = params2.autoOpenCreate;
  }
  dependencyMap = tmp12;
  const tmp2Result3 = stackNavigation(17221);
  const selectedTeenUser = tmp2Result3.useSelectedTeenUser();
  let id;
  if (selectedTeenUser != null) {
    id = selectedTeenUser.id;
  }
  const tmp15 = selectedSubPage(17242)();
  let closure_4 = tmp15;
  ref = id.useRef(false);
  const items = [true === autoOpenCreate, id, stackNavigation];
  const effect = id.useEffect(() => {
    const tmp = closure_2 && null != id && !ref.current;
    if (tmp) {
      ref.current = true;
      stackNavigation.setParams({ autoOpenCreate: false });
      const obj = { teenId: id };
      stackNavigation.navigate(UserSettingsSections.FAMILY_CENTER_SCHEDULE_DOWNTIME, obj);
    }
  }, items);
  const items1 = [stackNavigation, selectedSubPage, id, tmp15];
  const layoutEffect = id.useLayoutEffect(() => {
    let constants;
    let fn;
    let intl;
    if (selectedSubPage === FamilyCenterSubPages.SCREEN_TIME_CONTROLS) {
      if (null != id) {
        let obj = { title: intl.string(_modDef2900["1Op+NP"]), headerRight: fn };
        const setOptions = stackNavigation.setOptions;
        intl = intl3.intl;
        fn = undefined;
        if (!closure_4) {
          fn = (arg0) => {
            let intl;
            let teenId;
            let obj = {
              onPress() {
                const obj = { teenId };
                return navigation.navigate(constants.FAMILY_CENTER_SCHEDULE_DOWNTIME, obj);
              },
              label: intl.string(stackNavigation(closure_2[14]).t.OYkgVk)
            };
            const HeaderTextButton = stackNavigation(closure_2[16]).HeaderTextButton;
            const merged = Object.assign(arg0);
            intl = stackNavigation(closure_2[14]).intl;
            return closure_2_8(HeaderTextButton, obj);
          };
        }
        setOptions(obj);
      }
    }
    stackNavigation.setOptions({ title: "resolve", headerRight: "unicodeVersion" });
  }, items1);
  const SCREEN_TIME_CONTROLS = FamilyCenterSubPages.SCREEN_TIME_CONTROLS;
  const obj2 = { label: intl.string(stackNavigation(1114).t["+o1pDZ"]), id: FamilyCenterSubPages.CONTENT_AND_SOCIAL, page: closure_8(selectedSubPage(17264), {}) };
  intl = tmp2(1114).intl;
  const items2 = [obj2, ];
  const obj3 = { label: intl2.string(stackNavigation(1114).t.OAuOHD), id: FamilyCenterSubPages.DATA_AND_PRIVACY, page: closure_8(selectedSubPage(17265), {}) };
  intl2 = tmp2(1114).intl;
  items2[1] = obj3;
  const useSegmentedControlState = stackNavigation(9391).useSegmentedControlState;
  const tmp2Result4 = stackNavigation(9391);
  const obj4 = {
    items: items2,
    onPageChange(arg0) {
      const obj = FamilyCenterActionCreatorsDefault;
      const tab = obj.selectTab(items2[arg0].id);
    },
    pageWidth: num,
    defaultIndex: Math.max(items2.findIndex((id) => id.id === selectedSubPage), 0)
  };
  const segmentedControlState = useSegmentedControlState(obj4);
  const AnalyticsLocationProvider = tmp2(7762).AnalyticsLocationProvider;
  if (selectedSubPage === SCREEN_TIME_CONTROLS) {
    const obj5 = { value: analyticsLocations, children: closure_8(ref, obj6) };
    obj6 = { style: tmp.container, children: closure_8(SafeAreaPaddingView, obj7) };
    obj7 = { bottom: true, style: tmp.content, children: closure_8(selectedSubPage(17266), obj8) };
    SafeAreaPaddingView = tmp2(7720).SafeAreaPaddingView;
    obj9 = obj5;
    obj8 = { readOnly: tmp15 };
  } else {
    obj9 = { value: analyticsLocations, children: closure_9(closure_4, obj10) };
    obj10 = { style: tmp.container, ref, onLayout, children: items3 };
    const obj11 = { style: tmp.segmentedControlContainer, children: closure_8(stackNavigation(9392).SegmentedControl, obj12) };
    obj12 = { state: segmentedControlState };
    items3 = [closure_8(closure_4, obj11), ];
    const obj13 = { style: tmp.container, children: closure_8(ref, obj14) };
    obj14 = { children: closure_8(SafeAreaPaddingView2, obj15) };
    obj15 = { bottom: true, style: tmp.content, children: closure_8(stackNavigation(13825).SegmentedControlPages, obj16) };
    SafeAreaPaddingView2 = tmp2(7720).SafeAreaPaddingView;
    obj16 = { state: segmentedControlState };
    items3[1] = closure_8(closure_4, obj13);
  }
  return closure_8(AnalyticsLocationProvider, obj9);
};
