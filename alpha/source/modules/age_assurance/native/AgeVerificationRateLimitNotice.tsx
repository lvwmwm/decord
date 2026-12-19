// Module ID: 8174
// Function ID: 8175
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8163, 8170, 1114, 3654, 2]
// Exports: default

// Module 8174 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3654 from "module_3654" /* 3654 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8163 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8170).InlineNotice;
    const intl = tmp(1114).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3654.ltj4So)} role="status" />;
  }
  return tmp3;
};
