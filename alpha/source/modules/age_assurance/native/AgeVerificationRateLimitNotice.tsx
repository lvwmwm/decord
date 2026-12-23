// Module ID: 8274
// Function ID: 8275
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8263, 8270, 1114, 3719, 2]
// Exports: default

// Module 8274 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3719 from "module_3719" /* 3719 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8263 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8270).InlineNotice;
    const intl = tmp(1114).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3719.ltj4So)} role="status" />;
  }
  return tmp3;
};
