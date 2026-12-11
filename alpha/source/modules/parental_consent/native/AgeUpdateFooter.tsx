// Module ID: 20999
// Function ID: 21000
// Name: AgeUpdateFooter
// Dependencies: [19, 21, 5238, 5759, 1113, 3245, 8029, 5895, 2]
// Exports: default

// Module 20999 (AgeUpdateFooter)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3245 from "module_3245" /* 3245 */;
import Text_Text from "Text/Text" /* 5759 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5895 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8029 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5238 */;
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
  return <Text variant="body-md/medium" color="text-muted" style={closure_4().text}>{intl.format(_modDef3245.ifObbX, obj2)}</Text>;
};
