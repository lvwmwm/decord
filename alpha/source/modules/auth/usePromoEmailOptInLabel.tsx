// Module ID: 18373
// Function ID: 18374
// Name: usePromoEmailOptInLabel
// Dependencies: [18374, 1114, 2]
// Exports: usePromoEmailOptInLabel

// Module 18373 (usePromoEmailOptInLabel)
import intl2 from "intl" /* 1114 */;
import RegistrationEmailOptInCopyExperimentDefault from "RegistrationEmailOptInCopyExperiment" /* 18374 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/usePromoEmailOptInLabel.tsx");

export function usePromoEmailOptInLabel(ylFCLt, REGISTER_PROMO_EMAIL_CHECKBOX_MOBILE) {
  let LSoXK5 = ylFCLt;
  const obj = RegistrationEmailOptInCopyExperimentDefault;
  const obj2 = { location: REGISTER_PROMO_EMAIL_CHECKBOX_MOBILE };
  const trackingCopy = obj.useConfig(obj2).trackingCopy;
  const intl = intl2.intl;
  const string = intl.string;
  if (trackingCopy) {
    LSoXK5 = intl2.t.LSoXK5;
  }
  return string(LSoXK5);
}
