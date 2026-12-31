// Module ID: 11161
// Function ID: 11162
// Name: ConjureViewsActionCreators
// Dependencies: [8005, 11059, 11158, 572, 2]
// Exports: setConjurePendingViewPlacement

// Module 11161 (ConjureViewsActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11059 */;
import conjurePendingViewPlacement from "conjurePendingViewPlacement" /* 11158 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/ConjureViewsActionCreators.tsx");

export function setConjurePendingViewPlacement(projectId, conjureEffectivePendingPlacement) {
  let requestedAppLauncher;
  let tmp8;
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
  let isConjureLiveResult = null != publishStatus;
  if (isConjureLiveResult) {
    const obj = ConjurePublishTypes;
    isConjureLiveResult = obj.isConjureLive(publishStatus.publishState);
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = null != publishStatus.views;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = null == publishStatus.views.requestedAppLauncher;
  }
  if (isConjureLiveResult) {
    const obj2 = conjurePendingViewPlacement;
    isConjureLiveResult = !obj2.conjurePendingViewPlacementDiffers(publishStatus.views, conjureEffectivePendingPlacement);
  }
  const obj3 = { type: "CONJURE_PENDING_VIEW_PLACEMENT_SET", projectId, placement: tmp8, baseRequestedAppLauncher: requestedAppLauncher };
  tmp8 = null;
  const dispatch = DispatcherDefault.dispatch;
  DispatcherDefault;
  if (!isConjureLiveResult) {
    const obj6 = { activity: null, voiceChannel: null };
    ({ activity: obj4.activity, voiceChannel: obj4.voiceChannel } = conjureEffectivePendingPlacement);
    tmp8 = obj6;
  }
  requestedAppLauncher = undefined;
  if (publishStatus != null) {
    const views = publishStatus.views;
    if (views != null) {
      requestedAppLauncher = views.requestedAppLauncher;
    }
  }
  if (requestedAppLauncher == null) {
    requestedAppLauncher = null;
  }
  dispatch(obj3);
}
