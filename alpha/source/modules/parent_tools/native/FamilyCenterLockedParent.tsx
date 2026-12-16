// Module ID: 17041
// Function ID: 17042
// Name: FamilyCenterLockedParent
// Dependencies: [19, 17, 8420, 21, 5310, 575, 8112, 5967, 17036, 17042, 17037, 8176, 5831, 6162, 5845, 1114, 3705, 2889, 2]
// Exports: default

// Module 17041 (FamilyCenterLockedParent)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef3705 from "module_3705" /* 3705 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5967 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8112 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8420 */;
import useUserAgeGroupDefault from "useUserAgeGroup" /* 17036 */;
import useSelectedTabDefault from "useSelectedTab" /* 17037 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let tmp2;
const _modDef2889 = tmp2(2889);
function handleConfirmAge() {
  const obj = AgeVerificationActionCreatorsDefault;
  const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION };
  const result = obj.showAgeVerificationGetStartedModal(obj2);
}
const View = react_native.View;
const FamilyCenterSubPages = FamilyCenterConstants.FamilyCenterSubPages;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { container: obj2, text: { textAlign: "center" }, actions: { alignSelf: "stretch", paddingVertical: 0 } };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_16, marginTop: nativeDefault.space.PX_16, padding: nativeDefault.space.PX_24, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_FEEDBACK_WARNING, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
let closure_8 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterLockedParent.tsx");

export default function FamilyCenterLockedParent(showDisconnect) {
  let description;
  let intl;
  let intl2;
  let items1;
  let items2;
  let title;
  let flag = showDisconnect.showDisconnect;
  if (flag === undefined) {
    flag = false;
  }
  let handleTabChange;
  const tmp = closure_8();
  const tmp4 = useUserAgeGroupDefault();
  const obj = handleTabChange(17042);
  const parentAgeLockoutCopy = obj.getParentAgeLockoutCopy("teen" === tmp4);
  ({ title, description } = parentAgeLockoutCopy);
  handleTabChange = useSelectedTabDefault().handleTabChange;
  const items = [handleTabChange];
  const obj2 = { style: tmp.container, children: items1 };
  const callback = react.useCallback(() => {
    handleTabChange(FamilyCenterSubPages.REQUESTS);
  }, items);
  const obj3 = { size: "lg", color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
  const WarningIcon = handleTabChange(8176).WarningIcon;
  items1 = [closure_6(WarningIcon, obj3), , , ];
  const obj4 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp.text, children: title };
  items1[1] = closure_6(handleTabChange(5831).Heading, obj4);
  const obj5 = { variant: "body-md/normal", color: "text-default", style: tmp.text, children: description };
  items1[2] = closure_6(handleTabChange(5831).Text, obj5);
  const obj6 = { style: tmp.actions, children: items2 };
  const ButtonGroup = handleTabChange(6162).ButtonGroup;
  const obj7 = { variant: "primary", size: "md", grow: true, text: intl.string(_modDef3705["cI+bc/"]), onPress: handleConfirmAge };
  const Button = handleTabChange(5845).Button;
  intl = handleTabChange(1114).intl;
  items2 = [closure_6(Button, obj7), ];
  const tmp10 = closure_6;
  const tmp9 = View;
  if (flag) {
    const obj8 = { variant: "secondary", size: "md", grow: true, text: intl2.string(_modDef2889["c5L+sl"]), onPress: callback };
    const Button2 = tmp5(5845).Button;
    intl2 = tmp5(1114).intl;
    flag = tmp10(Button2, obj8);
  }
  items2[1] = flag;
  items1[3] = closure_7(ButtonGroup, obj6);
  return closure_7(tmp9, obj2);
};
