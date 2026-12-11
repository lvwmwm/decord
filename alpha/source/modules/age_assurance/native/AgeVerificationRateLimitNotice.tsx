// Module ID: 8096
// Function ID: 8097
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8085, 8092, 1113, 3601, 2]
// Exports: default

// Module 8096 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3601 from "module_3601" /* 3601 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8085 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8092).InlineNotice;
    const intl = tmp(1113).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3601.ltj4So)} role="status" />;
  }
  return tmp3;
};
