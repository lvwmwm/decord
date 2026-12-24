// Module ID: 17413
// Function ID: 17414
// Name: FamilyCenterSettingsControls
// Dependencies: [19, 17, 8515, 1071, 21, 5396, 575, 5923, 1114, 2933, 5971, 17414, 2128, 17417, 8578, 7020, 5922, 8513, 17400, 1509, 17418, 17419, 7111, 5937, 10496, 8564, 6113, 17321, 17420, 8517, 17421, 2]
// Exports: default

// Module 17413 (FamilyCenterSettingsControls)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import _modDef2933 from "module_2933" /* 2933 */;
import Text_Text from "Text/Text" /* 5923 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import useUserLinks from "useUserLinks" /* 8513 */;
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8517 */;
import LayerActionCreators from "LayerActionCreators" /* 8564 */;
import useSubscriptionParentalConsentEnabledDefault from "useSubscriptionParentalConsentEnabled" /* 8578 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10496 */;
import useUserIsTeenAgeGroupDefault from "useUserIsTeenAgeGroup" /* 17421 */;
import react from "react" /* 19 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8515 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap, importDefault;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
function SpendingLimitRow(teenId) {
  let fn;
  let intl10;
  let intl11;
  let intl4;
  let items;
  let items1;
  let obj10;
  let obj11;
  let obj3;
  let obj5;
  let obj7;
  let obj8;
  let stringResult3;
  let tmp20;
  let tmp29;
  let tmp30;
  teenId = teenId.teenId;
  let flag = teenId.hasLoaded;
  const cap = teenId.cap;
  if (flag === undefined) {
    flag = true;
  }
  const tmp = closure_10();
  let obj = teenId(17417);
  const spendingLimitDisplayState = obj.useSpendingLimitDisplayState(cap);
  const tmp6 = useSubscriptionParentalConsentEnabledDefault();
  const kind = spendingLimitDisplayState.kind;
  if ("off" === kind) {
    let obj2 = { trailing: closure_8(teenId(5923).Text, obj3) };
    const intl9 = tmp2(1114).intl;
    obj3 = { variant: "body-sm/normal", color: "text-subtle", children: intl9.string(_modDef2933.YEnpaj) };
    intl9.string(_modDef2933.YEnpaj);
    tmp20 = obj2;
  } else if ("on" === kind) {
    const obj4 = { trailing: closure_8(teenId(5923).Text, obj5) };
    tmp20 = obj4;
    obj5 = { variant: "body-sm/normal", color: "text-subtle", children: spendingLimitDisplayState.monthlyText };
  } else if ("close-to-limit" === kind) {
    const obj6 = { trailing: closure_8(teenId(5923).Text, obj7), subLabel: closure_8(teenId(5923).Text, obj8) };
    tmp20 = obj6;
    obj7 = { variant: "body-sm/normal", color: "text-subtle", children: spendingLimitDisplayState.monthlyText };
    obj8 = { variant: "body-sm/normal", style: tmp.subLabelWarning, children: spendingLimitDisplayState.remainingText };
  } else if ("spent" === kind) {
    const obj9 = { trailing: closure_8(teenId(5923).Text, obj10), subLabel: closure_8(teenId(5923).Text, obj11) };
    obj10 = { variant: "body-sm/normal", color: "text-subtle", children: spendingLimitDisplayState.monthlyText };
    const intl8 = tmp2(1114).intl;
    obj11 = { variant: "body-sm/normal", style: tmp.subLabelCritical, children: intl8.string(_modDef2933.Q2msVQ) };
    intl8.string(_modDef2933.Q2msVQ);
    tmp20 = obj9;
  } else if ("blocked" === kind) {
    let tmp11;
    const obj12 = { trailing: null, subLabel: null };
    if (tmp6) {
      let tmp17;
      if (null == teenId) {
        const intl7 = tmp2(1114).intl;
        const obj13 = { variant: "body-sm/normal", style: tmp.subLabelCritical, children: intl7.string(_modDef2933["04rD6m"]) };
        intl7.string(_modDef2933["04rD6m"]);
        tmp17 = closure_8(tmp2(5923).Text, obj13);
      } else {
        const obj14 = { variant: "body-sm/normal", color: "text-muted", accessibilityLabel: "" + stringResult3 + " \u00B7 " + intl4.string(_modDef2933.Amjgus), children: items };
        const Text = tmp2(5923).Text;
        const intl3 = tmp2(1114).intl;
        stringResult3 = intl3.string(_modDef2933["04rD6m"]);
        intl4 = tmp2(1114).intl;
        const _HermesInternal = HermesInternal;
        const intl5 = tmp2(1114).intl;
        items = [, , ];
        const obj15 = { variant: "body-sm/normal", style: tmp.subLabelCritical, children: intl5.string(_modDef2933["04rD6m"]) };
        intl5.string(_modDef2933["04rD6m"]);
        items[0] = closure_8(teenId(5923).Text, obj15);
        items[1] = " \u00B7 ";
        const intl6 = tmp2(1114).intl;
        items[2] = intl6.string(_modDef2933.Amjgus);
        tmp17 = closure_9(Text, obj14);
      }
      obj12.subLabel = tmp17;
      tmp11 = obj12;
    } else {
      const intl = tmp2(1114).intl;
      const obj16 = { variant: "body-sm/normal", color: "text-subtle", children: intl.string(_modDef2933.kGFuGn) };
      intl.string(_modDef2933.kGFuGn);
      obj12.trailing = closure_8(teenId(5923).Text, obj16);
      const intl2 = tmp2(1114).intl;
      const obj17 = { variant: "body-sm/normal", style: tmp.subLabelCritical, children: intl2.string(_modDef2933.FUu2b0) };
      intl2.string(_modDef2933.FUu2b0);
      obj12.subLabel = closure_8(teenId(5923).Text, obj17);
      tmp11 = obj12;
    }
    tmp20 = tmp11;
  }
  let subLabel;
  const trailing = tmp20.trailing;
  if (flag) {
    subLabel = tmp20.subLabel;
  }
  const obj18 = { label: intl10.string(_modDef2933.gMeekL), trailing: tmp29, subLabel: tmp30, onPress: fn, arrow: null != teenId, disabled: null == teenId };
  const TableRow = tmp2(7020).TableRow;
  intl10 = tmp2(1114).intl;
  tmp29 = undefined;
  if (flag) {
    tmp29 = trailing;
  }
  tmp30 = subLabel;
  if (tmp6) {
    const obj19 = { spacing: nativeDefault.space.PX_4, children: items1 };
    const Stack = tmp2(5922).Stack;
    const obj20 = { variant: "body-xs/medium", color: "text-muted", children: intl11.string(_modDef2933.SOZoha) };
    const Text2 = tmp2(5923).Text;
    intl11 = tmp2(1114).intl;
    items1 = [closure_8(Text2, obj20), subLabel];
    tmp30 = closure_9(Stack, obj19);
  }
  fn = undefined;
  if (null != teenId) {
    fn = () => {
      const obj = ModalActionCreatorsDefault;
      const obj2 = { teenId };
      obj.pushLazy(asyncRequire(17414, dependencyMap.paths), obj2, hasOwnProperty, { animation: "slide_from_right" });
    };
  }
  return closure_8(TableRow, obj18);
}
function FamilyCenterSettingsTeenControls() {
  let TableRowGroup;
  let activeLinkUserIds;
  let handleTimeControlsPress;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let obj11;
  let obj13;
  let obj8;
  let subLabel;
  let trailing;
  function handleOpenSettings() {
    navigation.navigate(UserSettingsSections.CONTENT_AND_SOCIAL);
  }
  let tmp = closure_10();
  let obj = activeLinkUserIds(handleOpenSettings[17]);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  const obj2 = activeLinkUserIds(handleOpenSettings[18]);
  const selectedTeenUser = obj2.useSelectedTeenUser();
  const obj3 = activeLinkUserIds(handleOpenSettings[19]);
  importDefault = obj3.useNavigation();
  let rules;
  if (selectedTeenUser != null) {
    const restrictedSchedule = selectedTeenUser.restrictedSchedule;
    if (restrictedSchedule != null) {
      rules = restrictedSchedule.rules;
    }
  }
  if (rules == null) {
    rules = [];
  }
  const tmp2Result = activeLinkUserIds(handleOpenSettings[13]);
  const teenSpendingLimit = tmp2Result.useTeenSpendingLimit();
  const tmp2Result2 = activeLinkUserIds(handleOpenSettings[20]);
  let showTeenSubscriptionPurchasesRow = tmp2Result2.useShowTeenSubscriptionPurchasesRow();
  ({ subLabel, trailing } = require("useScheduleTimeControlsRowProps")(rules));
  const obj4 = { style: tmp.teenControlsContainer, children: items1 };
  require("useScheduleTimeControlsRowProps")(rules);
  const Stack = tmp2(tmp3[16]).Stack;
  const obj5 = { style: tmp.controlledSettingsHeader, children: items };
  const Stack2 = tmp2(tmp3[16]).Stack;
  const obj6 = { variant: "body-sm/semibold", children: intl.string(require("module_2933").ahKIJO) };
  const Text = tmp2(tmp3[7]).Text;
  intl = tmp2(tmp3[8]).intl;
  items = [closure_8(Text, obj6), ];
  const obj7 = { variant: "body-sm/medium", color: "text-muted", children: intl2.format(require("module_2933").X9rW0j, obj8) };
  const Text2 = tmp2(tmp3[7]).Text;
  intl2 = tmp2(tmp3[8]).intl;
  obj8 = {
    openSettingsHook(children, arg1) {
      const obj = { variant: "body-sm/medium", color: "text-link", onPress: handleOpenSettings, children };
      return metroImportAll(Text_Text.Text, obj, arg1);
    }
  };
  items[1] = closure_8(Text2, obj7);
  items1 = [closure_9(Stack2, obj5), , ];
  const obj9 = { style: tmp.controlsGroup, children: closure_9(TableRowGroup, obj11) };
  TableRowGroup = tmp2(tmp3[22]).TableRowGroup;
  const items2 = [closure_8(SpendingLimitRow, { cap: teenSpendingLimit }), , ];
  const tmp11 = View;
  if (showTeenSubscriptionPurchasesRow) {
    showTeenSubscriptionPurchasesRow = tmp10(tmp7(tmp3[20]), {});
  }
  items2[1] = showTeenSubscriptionPurchasesRow;
  const obj10 = { label: intl3.string(require("module_2933")["1Op+NP"]), subLabel, trailing, onPress: handleTimeControlsPress, arrow: rules.length > 0 };
  const TableRow = tmp2(tmp3[15]).TableRow;
  intl3 = tmp2(tmp3[8]).intl;
  handleTimeControlsPress = undefined;
  if (rules.length > 0) {
    handleTimeControlsPress = function handleTimeControlsPress() {
      const obj = { selectedSubPage: metroRequire.SCREEN_TIME_CONTROLS };
      navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, obj);
    };
  }
  obj11 = { hasIcons: false, children: items2 };
  items2[2] = closure_8(TableRow, obj10);
  items1[1] = closure_8(tmp11, obj9);
  const obj12 = {
    text: intl4.formatToPlainString(require("module_2933").w0JA3P, obj13),
    onPress: function handleMessageParentClick() {
      let length;
      const tmp = openLinkedUsersChannelDefault;
      tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
        const presentFailedToast = activeLinkUserIds(handleOpenSettings[26]).presentFailedToast;
        activeLinkUserIds(handleOpenSettings[26]);
        const intl = activeLinkUserIds(handleOpenSettings[8]).intl;
        const obj = { count: length.length };
        return presentFailedToast(intl.formatToPlainString(navigation(handleOpenSettings[9]).D1BwNC, obj));
      });
    },
    shrink: true,
    grow: false,
    variant: "secondary",
    size: "sm"
  };
  const Button = tmp2(tmp3[23]).Button;
  intl4 = tmp2(tmp3[8]).intl;
  obj13 = { count: activeLinkUserIds.length };
  items1[2] = closure_8(Button, obj12);
  return closure_9(Stack, obj4);
}
function FamilyCenterSettingsParentalControls() {
  let TableRowGroup;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items1;
  let items2;
  let selectedTeenUser;
  let subLabel;
  let trailing;
  const tmp = closure_10();
  let tmp2 = selectedTeenUser;
  let tmp3 = dependencyMap;
  let obj = selectedTeenUser(17400);
  selectedTeenUser = obj.useSelectedTeenUser();
  const obj2 = selectedTeenUser(17400);
  const shouldLoadSettingsForSelectedTeenUser = obj2.useShouldLoadSettingsForSelectedTeenUser();
  const obj3 = selectedTeenUser(1509);
  dependencyMap = obj3.useNavigation();
  let rules;
  if (selectedTeenUser != null) {
    const restrictedSchedule = selectedTeenUser.restrictedSchedule;
    if (restrictedSchedule != null) {
      rules = restrictedSchedule.rules;
    }
  }
  if (rules == null) {
    rules = [];
  }
  const ParentalControlledSpendingLimit = tmp2(17321).ParentalControlledSpendingLimit;
  let id;
  const useControlledSetting = ParentalControlledSpendingLimit.useControlledSetting;
  if (selectedTeenUser != null) {
    id = selectedTeenUser.id;
  }
  const controlledSetting = useControlledSetting(id);
  let id1;
  const useShowSubscriptionPurchasesRow = tmp2(17420).useShowSubscriptionPurchasesRow;
  tmp2(17420);
  if (selectedTeenUser != null) {
    id1 = selectedTeenUser.id;
  }
  const showSubscriptionPurchasesRow = useShowSubscriptionPurchasesRow(id1);
  let id2;
  const useHasLoadedSettingsForTeen = tmp2(17400).useHasLoadedSettingsForTeen;
  tmp2(17400);
  if (selectedTeenUser != null) {
    id2 = selectedTeenUser.id;
  }
  let id3;
  const hasLoadedSettingsForTeen = useHasLoadedSettingsForTeen(id2);
  const useEffect = rules.useEffect;
  if (selectedTeenUser != null) {
    id3 = selectedTeenUser.id;
  }
  const items = [id3, shouldLoadSettingsForSelectedTeenUser];
  const effect = useEffect(() => {
    let id;
    if (selectedTeenUser != null) {
      id = tmp.id;
    }
    const tmp3 = null != id && shouldLoadSettingsForSelectedTeenUser;
    if (tmp3) {
      const obj = FamilyCenterActionCreatorsDefault;
      const teenSettingsAndConsents = obj.fetchTeenSettingsAndConsents(tmp.id);
    }
  }, items);
  ({ subLabel, trailing } = shouldLoadSettingsForSelectedTeenUser(17419)(rules));
  const obj4 = { style: tmp.parentalControlsContainer, children: items1 };
  shouldLoadSettingsForSelectedTeenUser(17419)(rules);
  const Stack = tmp2(5922).Stack;
  const obj5 = { variant: "body-sm/semibold", children: intl.string(shouldLoadSettingsForSelectedTeenUser(2933).ahKIJO) };
  const Text = tmp2(5923).Text;
  intl = tmp2(1114).intl;
  items1 = [closure_8(Text, obj5), , ];
  const obj6 = { variant: "body-sm/medium", color: "text-muted", children: intl2.string(shouldLoadSettingsForSelectedTeenUser(2933).Sv236e) };
  const Text2 = tmp2(5923).Text;
  intl2 = tmp2(1114).intl;
  items1[1] = closure_8(Text2, obj6);
  const obj7 = { style: tmp.controlsGroup, children: closure_9(TableRowGroup, { hasIcons: false, children: items2 }) };
  TableRowGroup = tmp2(7111).TableRowGroup;
  const obj8 = {
    label: intl3.string(tmp2(1114).t["+o1pDZ"]),
    onPress() {
      const obj = { selectedSubPage: metroRequire.CONTENT_AND_SOCIAL };
      navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, obj);
    },
    arrow: true
  };
  const TableRow = tmp2(7020).TableRow;
  intl3 = tmp2(1114).intl;
  items2 = [closure_8(TableRow, obj8), , , , ];
  const obj9 = {
    label: intl4.string(tmp2(1114).t.OAuOHD),
    onPress() {
      const obj = { selectedSubPage: metroRequire.DATA_AND_PRIVACY };
      navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, obj);
    },
    arrow: true
  };
  const TableRow2 = tmp2(7020).TableRow;
  intl4 = tmp2(1114).intl;
  items2[1] = closure_8(TableRow2, obj9);
  let id4;
  const tmp21 = View;
  if (selectedTeenUser != null) {
    id4 = selectedTeenUser.id;
  }
  let tmp20Result = null != id4;
  if (tmp20Result) {
    const obj10 = { cap: controlledSetting, teenId: selectedTeenUser.id, hasLoaded: hasLoadedSettingsForTeen };
    tmp20Result = tmp20(SpendingLimitRow, obj10);
  }
  items2[2] = tmp20Result;
  let id5;
  if (selectedTeenUser != null) {
    id5 = selectedTeenUser.id;
  }
  let tmp20Result3 = null != id5 && showSubscriptionPurchasesRow;
  if (tmp20Result3) {
    const obj11 = { teenId: selectedTeenUser.id };
    tmp20Result3 = tmp20(tmp17(17420), obj11);
  }
  items2[3] = tmp20Result3;
  let id6;
  if (selectedTeenUser != null) {
    id6 = selectedTeenUser.id;
  }
  let tmp20Result4 = null != id6;
  if (tmp20Result4) {
    const obj12 = {
      label: intl5.string(shouldLoadSettingsForSelectedTeenUser(2933)["1Op+NP"]),
      subLabel,
      trailing,
      onPress: function handleScreenTimeControlsPress() {
          let tmp2;
          const obj = { selectedSubPage: metroRequire.SCREEN_TIME_CONTROLS, autoOpenCreate: tmp2 };
          tmp2 = 0 === rules.length;
          const navigate = navigation.navigate;
          const FAMILY_CENTER_PARENTAL_CONTROLS = UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS;
          if (tmp2) {
            let id;
            if (selectedTeenUser != null) {
              id = selectedTeenUser.id;
            }
            tmp2 = null != id;
          }
          navigate(FAMILY_CENTER_PARENTAL_CONTROLS, obj);
        },
      arrow: true
    };
    const TableRow3 = tmp2(7020).TableRow;
    intl5 = tmp2(1114).intl;
    tmp20Result4 = tmp20(TableRow3, obj12);
  }
  items2[4] = tmp20Result4;
  items1[2] = closure_8(tmp21, obj7);
  return closure_9(Stack, obj4);
}
const View = react_native.View;
({ CHANGE_SPENDING_LIMIT_MODAL_KEY: hasOwnProperty, FamilyCenterSubPages: metroRequire } = FamilyCenterConstants);
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { teenControlsContainer: obj2, controlledSettingsHeader: obj3, parentalControlsContainer: obj4, controlsGroup: obj5, subLabelWarning: obj6, subLabelCritical: obj7 };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { gap: nativeDefault.space.PX_4 };
obj5 = { marginTop: nativeDefault.space.PX_8 };
obj6 = { color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
obj7 = { color: nativeDefault.colors.TEXT_FEEDBACK_CRITICAL };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterSettingsControls.tsx");

export default function FamilyCenterSettingsControls() {
  let tmp3Result = null;
  const tmp = useUserIsTeenAgeGroupDefault();
  const obj = useUserLinks;
  if (0 !== obj.useActiveLinkUserIds().length) {
    const obj2 = { children: metroImportAll(tmp ? FamilyCenterSettingsTeenControls : FamilyCenterSettingsParentalControls, {}) };
    tmp3Result = tmp3(View, obj2);
  }
  return tmp3Result;
};
