// Module ID: 20951
// Function ID: 20952
// Name: AgeUpdateFooter
// Dependencies: [19, 21, 5204, 5725, 1113, 3241, 7993, 5861, 2]
// Exports: default

// Module 20951 (AgeUpdateFooter)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3241 from "module_3241" /* 3241 */;
import Text_Text from "Text/Text" /* 5725 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5861 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7993 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5204 */;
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
  return <Text variant="body-md/medium" color="text-muted" style={closure_4().text}>{intl.format(_modDef3241.ifObbX, obj2)}</Text>;
};
