// Module ID: 8060
// Function ID: 8061
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8049, 8056, 1113, 3567, 2]
// Exports: default

// Module 8060 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3567 from "module_3567" /* 3567 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8049 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8056).InlineNotice;
    const intl = tmp(1113).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3567.ltj4So)} role="status" />;
  }
  return tmp3;
};
