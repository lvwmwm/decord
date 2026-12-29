// Module ID: 17453
// Function ID: 17454
// Name: FamilyCenterParentVerificationNotice
// Dependencies: [17, 21, 5398, 575, 8210, 6063, 17444, 8582, 17450, 8273, 2]
// Exports: default

// Module 17453 (FamilyCenterParentVerificationNotice)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6063 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8210 */;
import InlineNotice2 from "InlineNotice" /* 8273 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8582 */;
import useUserAgeGroupDefault from "useUserAgeGroup" /* 17444 */;
import FamilyCenterAgeConfirmationCopy from "FamilyCenterAgeConfirmationCopy" /* 17450 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
function handleConfirmAge() {
  const obj = AgeVerificationActionCreatorsDefault;
  const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION };
  const result = obj.showAgeVerificationGetStartedModal(obj2);
}
const View = react_native.View;
const jsx = Fragment.jsx;
let obj = { container: obj2 };
obj2 = { marginTop: nativeDefault.space.PX_16 };
let closure_5 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterParentVerificationNotice.tsx");

export default function FamilyCenterParentVerificationNotice() {
  let message;
  let title;
  const tmp = closure_5();
  const tmp3 = useUserAgeGroupDefault();
  if (useIsInAdultAgeGroupDefault()) {
    return null;
  } else {
    const tmp4 = "teen" === tmp3;
    const obj = FamilyCenterAgeConfirmationCopy;
    const teenViewNoticeCopy = obj.getTeenViewNoticeCopy(tmp4, handleConfirmAge);
    const actionText = teenViewNoticeCopy.actionText;
    ({ title, message } = teenViewNoticeCopy);
    const InlineNotice = InlineNotice2.InlineNotice;
    const tmp6 = handleConfirmAge;
    if (null != actionText) {
      const tmp11 = { text: actionText, onPress: tmp6 };
      const obj4 = { text: actionText, onPress: tmp6 };
    }
    return <tmp9 style={tmp.container}>{null}</tmp9>;
  }
};
