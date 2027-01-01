// Module ID: 11042
// Function ID: 11043
// Name: conjureCopyWidgetOffer
// Dependencies: [5553, 572, 2]
// Exports: hasProfileWidget, setConjureCopyWidgetOffered

// Module 11042 (conjureCopyWidgetOffer)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyWidgetOffer.tsx");

export function hasProfileWidget(supported_surfaces) {
  let flag;
  if (supported_surfaces != null) {
    supported_surfaces = supported_surfaces.supported_surfaces;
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
