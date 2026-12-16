// Module ID: 8179
// Function ID: 8180
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8168, 8175, 1114, 3673, 2]
// Exports: default

// Module 8179 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3673 from "module_3673" /* 3673 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8168 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8175).InlineNotice;
    const intl = tmp(1114).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3673.ltj4So)} role="status" />;
  }
  return tmp3;
};
