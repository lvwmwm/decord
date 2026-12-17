// Module ID: 17081
// Function ID: 17082
// Name: FamilyCenterParentVerificationNotice
// Dependencies: [17, 21, 5315, 575, 8120, 5983, 17072, 8492, 17078, 8183, 2]
// Exports: default

// Module 17081 (FamilyCenterParentVerificationNotice)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5983 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8120 */;
import InlineNotice2 from "InlineNotice" /* 8183 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8492 */;
import useUserAgeGroupDefault from "useUserAgeGroup" /* 17072 */;
import FamilyCenterAgeConfirmationCopy from "FamilyCenterAgeConfirmationCopy" /* 17078 */;
import createStyles from "createStyles" /* 5315 */;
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
