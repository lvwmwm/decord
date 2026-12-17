// Module ID: 8187
// Function ID: 8188
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8176, 8183, 1114, 3676, 2]
// Exports: default

// Module 8187 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3676 from "module_3676" /* 3676 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8176 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8183).InlineNotice;
    const intl = tmp(1114).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3676.ltj4So)} role="status" />;
  }
  return tmp3;
};
