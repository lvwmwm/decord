// Module ID: 20866
// Function ID: 20867
// Name: AgeUpdateFooter
// Dependencies: [19, 21, 5186, 5708, 1113, 3238, 7975, 5844, 2]
// Exports: default

// Module 20866 (AgeUpdateFooter)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3238 from "module_3238" /* 3238 */;
import Text_Text from "Text/Text" /* 5708 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5844 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7975 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_4 = createStyles.createStyles({ text: { textAlign: "center" } });
const result = size.fileFinishedImporting("modules/parental_consent/native/AgeUpdateFooter.tsx");

export default function AgeUpdateFooter() {
  closure_4();
  const Text = Text_Text.Text;
  const intl = intl2.intl;
  let obj2 = {
    handleAgeVerifyHook() {
      const obj = AgeVerificationActionCreatorsDefault;
      const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PARENTAL_CONSENT_LOCKOUT };
      return obj.showAgeVerificationGetStartedModal(obj2);
    }
  };
  return <Text variant="body-md/medium" color="text-muted" style={closure_4().text}>{intl.format(_modDef3238.ifObbX, obj2)}</Text>;
};
