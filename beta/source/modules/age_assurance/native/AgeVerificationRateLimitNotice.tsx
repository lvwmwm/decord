// Module ID: 8272
// Function ID: 8273
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8261, 8268, 1114, 3717, 2]
// Exports: default

// Module 8272 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3717 from "module_3717" /* 3717 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8261 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8268).InlineNotice;
    const intl = tmp(1114).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3717.ltj4So)} role="status" />;
  }
  return tmp3;
};
