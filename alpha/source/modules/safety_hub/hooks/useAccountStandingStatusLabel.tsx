// Module ID: 17052
// Function ID: 17053
// Name: useAccountStandingStatusLabel
// Dependencies: [12807, 12828, 17053, 1114, 17054, 2]
// Exports: useAccountStandingStatusLabel

// Module 17052 (useAccountStandingStatusLabel)
import intl2 from "intl" /* 1114 */;
import useSafetyHubAccountStanding from "useSafetyHubAccountStanding" /* 12807 */;
import useSafetyHubInitialized from "useSafetyHubInitialized" /* 12828 */;
import useSafetyHubFetchError from "useSafetyHubFetchError" /* 17053 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/safety_hub/hooks/useAccountStandingStatusLabel.tsx");

export function useAccountStandingStatusLabel() {
  let formatToPlainStringResult;
  const obj = useSafetyHubAccountStanding;
  const safetyHubAccountStanding = obj.useSafetyHubAccountStanding();
  const obj2 = useSafetyHubInitialized;
  const safetyHubInitialized = obj2.useSafetyHubInitialized();
  const obj3 = useSafetyHubFetchError;
  const safetyHubFetchError = obj3.useSafetyHubFetchError();
  const intl = intl2.intl;
  if (safetyHubInitialized) {
    const obj4 = {
      hook(arg0) {
          return arg0;
        }
    };
    formatToPlainStringResult = intl.formatToPlainString(tmp(17054).ACCOUNT_STANDING_SHORT_STATUS[safetyHubAccountStanding.state], obj4);
  } else {
    let ZTNur7;
    const string = intl.string;
    if (null != safetyHubFetchError) {
      ZTNur7 = tmp(1114).t.TDRvqs;
    } else {
      ZTNur7 = tmp(1114).t.ZTNur7;
    }
    formatToPlainStringResult = string(ZTNur7);
  }
  return formatToPlainStringResult;
}
