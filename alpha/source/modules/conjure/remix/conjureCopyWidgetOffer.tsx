// Module ID: 10921
// Function ID: 10922
// Name: conjureCopyWidgetOffer
// Dependencies: [5454, 572, 2]
// Exports: hasProfileWidget, setConjureCopyWidgetOffered

// Module 10921 (conjureCopyWidgetOffer)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyWidgetOffer.tsx");

export function hasProfileWidget(c0) {
  let flag;
  if (c0 != null) {
    const supported_surfaces = c0.supported_surfaces;
    if (supported_surfaces != null) {
      flag = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function setConjureCopyWidgetOffered(application_id, offered) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_COPY_WIDGET_OFFER_SET", applicationId: application_id, offered };
  obj.dispatch(obj2);
}
