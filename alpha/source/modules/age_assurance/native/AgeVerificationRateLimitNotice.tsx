// Module ID: 8202
// Function ID: 8203
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8191, 8198, 1114, 3684, 2]
// Exports: default

// Module 8202 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3684 from "module_3684" /* 3684 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8191 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8198).InlineNotice;
    const intl = tmp(1114).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3684.ltj4So)} role="status" />;
  }
  return tmp3;
};
