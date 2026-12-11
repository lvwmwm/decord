// Module ID: 8101
// Function ID: 8102
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8090, 8097, 1113, 3603, 2]
// Exports: default

// Module 8101 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3603 from "module_3603" /* 3603 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8090 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8097).InlineNotice;
    const intl = tmp(1113).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3603.ltj4So)} role="status" />;
  }
  return tmp3;
};
