// Module ID: 20434
// Function ID: 20435
// Name: AgeUpdateFooter
// Dependencies: [19, 21, 5044, 5635, 1112, 3176, 7871, 6829, 2]
// Exports: default

// Module 20434 (AgeUpdateFooter)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3176 from "module_3176" /* 3176 */;
import Text_Text from "Text/Text" /* 5635 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6829 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7871 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5044 */;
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
  return <Text variant="body-md/medium" color="text-muted" style={closure_4().text}>{intl.format(_modDef3176.ifObbX, obj2)}</Text>;
};
