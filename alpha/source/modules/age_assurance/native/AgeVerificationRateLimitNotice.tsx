// Module ID: 8046
// Function ID: 8047
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8035, 8042, 1113, 3564, 2]
// Exports: default

// Module 8046 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3564 from "module_3564" /* 3564 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8035 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8042).InlineNotice;
    const intl = tmp(1113).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3564.ltj4So)} role="status" />;
  }
  return tmp3;
};
