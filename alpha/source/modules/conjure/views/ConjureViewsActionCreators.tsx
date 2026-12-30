// Module ID: 11159
// Function ID: 11160
// Name: ConjureViewsActionCreators
// Dependencies: [8005, 11057, 11156, 572, 2]
// Exports: setConjurePendingViewPlacement

// Module 11159 (ConjureViewsActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11057 */;
import conjurePendingViewPlacement from "conjurePendingViewPlacement" /* 11156 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/ConjureViewsActionCreators.tsx");

export function setConjurePendingViewPlacement(projectId, pendingPlacement) {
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
    const obj2 = conjurePendingViewPlacement;
    isConjureLiveResult = !obj2.conjurePendingViewPlacementDiffers(publishStatus.views, pendingPlacement);
  }
  const obj3 = { type: "CONJURE_PENDING_VIEW_PLACEMENT_SET", projectId, placement: tmp8 };
  tmp8 = null;
  const dispatch = DispatcherDefault.dispatch;
  DispatcherDefault;
  if (!isConjureLiveResult) {
    const obj6 = { activity: null, voiceChannel: null };
    ({ activity: obj4.activity, voiceChannel: obj4.voiceChannel } = pendingPlacement);
    tmp8 = obj6;
  }
  dispatch(obj3);
}
