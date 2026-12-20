// Module ID: 17286
// Function ID: 17287
// Name: FamilyCenterActivitySection
// Dependencies: [32, 19, 17, 8417, 21, 5299, 575, 12915, 8480, 8483, 17281, 5827, 6017, 1114, 2870, 12911, 17287, 6933, 2]
// Exports: default

// Module 17286 (FamilyCenterActivitySection)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5827 */;
import useSubscriptionParentalConsentEnabledDefault from "useSubscriptionParentalConsentEnabled" /* 8480 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8483 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12915 */;
import useFamilyCenterActivities from "useFamilyCenterActivities" /* 17281 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8417 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj5;
function FamilyCenterActivitySectionHeader(displayType) {
  displayType = displayType.displayType;
  const tmp = closure_11();
  let flag = useIsParentExperienceDefault();
  const tmp3 = useSubscriptionParentalConsentEnabledDefault();
  const obj = FamilyCenterUtils;
  const activityTypeTextConfigs = obj.getActivityTypeTextConfigs();
  const value = activityTypeTextConfigs.get(displayType);
  const obj4 = useFamilyCenterActivities;
  const actionTotalsForDisplayType = obj4.useActionTotalsForDisplayType(displayType);
  const obj5 = useFamilyCenterActivities;
  const formattedTotalForDisplayType = obj5.useFormattedTotalForDisplayType(displayType);
  if (displayType === metroImportAll.PURCHASES) {
    let tmp9 = formattedTotalForDisplayType;
    let sectionHeaderResult;
    if (value != null) {
      sectionHeaderResult = value.sectionHeader(tmp9);
    }
    let sectionDescription1;
    if (value != null) {
      sectionDescription1 = value.sectionDescription;
    }
    let tmp13 = null;
    if (undefined !== sectionDescription1) {
      let sectionDescriptionResult;
      if (value != null) {
        const sectionDescription = value.sectionDescription;
        if (flag == null) {
          flag = false;
        }
        sectionDescriptionResult = sectionDescription(flag, tmp3);
      }
      tmp13 = sectionDescriptionResult;
    }
    const obj2 = { variant: "body-sm/semibold", style: tmp.header, children: sectionHeaderResult };
    const items = [React4(Text_Text.Text, obj2), ];
    let tmp17Result = null;
    const tmp15 = authStore;
    const tmp16 = metroRequire;
    const tmp17 = React4;
    if (null !== tmp13) {
      const obj3 = { variant: "body-sm/medium", color: "text-muted", style: tmp.description, children: tmp13 };
      tmp17Result = tmp17(tmp4(5827).Text, obj3);
    }
    const obj6 = { children: items };
    items[1] = tmp17Result;
    return tmp15(tmp16, obj6);
  }
  tmp9 = actionTotalsForDisplayType;
}
({ ActivityIndicator: hasOwnProperty, View: metroRequire } = react_native);
({ FAMILY_CENTER_ITEMS_SHOWN_INCREMENTS: metroImportDefault, TeenActionDisplayType: metroImportAll } = FamilyCenterConstants);
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: obj2, description: obj3 };
obj2 = { marginBottom: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_8 };
let closure_11 = createStyles(obj);
createStyles = createStyles_mod;
let obj4 = { container: { display: "flex" }, loadMoreContainer: { display: "flex", flexDirection: "row", flex: 1, alignItems: "center", justifyContent: "center", width: "100%" }, loadMore: obj5, loadMoreButton: { paddingVertical: 4 } };
obj5 = { display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", borderBottomRightRadius: nativeDefault.radii.sm, borderBottomLeftRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, width: "60%" };
let closure_13 = createStyles.createStyles(obj4);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterActivitySection.tsx");

export default function FamilyCenterActivitySection(displayType) {
  let closure_2;
  let items1;
  let obj11;
  let obj9;
  let tmp20Result;
  displayType = displayType.displayType;
  const tmp = closure_13();
  let obj = displayType(17281);
  const actionsForDisplayType = obj.useActionsForDisplayType(displayType);
  const obj2 = displayType(17281);
  const actionTotalsForDisplayType = obj2.useActionTotalsForDisplayType(displayType);
  const callback = react.useCallback(() => {
    const presentFailedToast = displayType(closure_2[12]).presentFailedToast;
    displayType(closure_2[12]);
    const intl = displayType(closure_2[13]).intl;
    presentFailedToast(intl.string(loadMore(closure_2[14]).Wu8BK2));
  }, []);
  const obj3 = displayType(12911);
  const familyCenterActions = obj3.useFamilyCenterActions({ onError: callback });
  const loadMore = familyCenterActions.loadMore;
  const isMoreLoading = familyCenterActions.isMoreLoading;
  const tmp8 = _slicedToArray(react.useState(closure_7), 2);
  dependencyMap = tmp8[1];
  const substr = actionsForDisplayType.slice(0, tmp8[0]);
  const items = [loadMore, displayType];
  const tmp7 = closure_7;
  if (0 === actionsForDisplayType.length) {
    return null;
  } else {
    let intl = tmp2(1114).intl;
    const formatToPlainString = intl.formatToPlainString;
    const _Math = Math;
    const obj4 = { pageSize: Math.min(actionTotalsForDisplayType - substr.length, tmp7) };
    const v7dMmJY = loadMore(2870)["7dMmJY"];
    const formatToPlainStringResult = formatToPlainString(v7dMmJY, obj4);
    const obj5 = { style: tmp.container, children: items1 };
    const obj6 = { displayType };
    items1 = [
      closure_9(FamilyCenterActivitySectionHeader, obj6),
      substr.map((action) => {
          const obj = { action };
          return closure_1_9(loadMore(closure_2[16]), obj, action.event_id);
        }),

    ];
    let tmp20Result2 = null;
    const tmp18 = closure_10;
    if (substr.length < actionTotalsForDisplayType) {
      const obj7 = { style: tmp.loadMoreContainer, children: tmp20Result };
      if (isMoreLoading) {
        const obj8 = { style: tmp.loadMore, children: closure_9(closure_5, obj9) };
        obj9 = { style: tmp.loadMoreButton, animating: true, color: "#fff", size: "small" };
        tmp20Result = tmp20(tmp19, obj8);
      } else {
        const obj10 = { style: tmp.loadMore, accessibilityLabel: formatToPlainStringResult, accessibilityRole: "button", onPress: tmp9, children: closure_9(displayType(5827).Text, obj11) };
        const PressableOpacity = tmp2(6933).PressableOpacity;
        obj11 = { style: tmp.loadMoreButton, variant: "body-xs/semibold", color: "text-overlay-light", children: formatToPlainStringResult };
        tmp20Result = tmp20(PressableOpacity, obj10);
      }
      tmp20Result2 = tmp20(tmp19, obj7);
    }
    items1[2] = tmp20Result2;
    return tmp18(closure_6, obj5);
  }
};
