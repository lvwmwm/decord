// Module ID: 19063
// Function ID: 19064
// Name: joinConjurePreviewActivity
// Dependencies: [5580, 11219, 8009, 572, 2]
// Exports: default

// Module 19063 (joinConjurePreviewActivity)
import DispatcherDefault from "Dispatcher" /* 572 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8009 */;
import Constants from "Constants" /* 11219 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const ActivityIntent = Constants.ActivityIntent;
const result = size.fileFinishedImporting("modules/conjure/presence/joinConjurePreviewActivity.tsx");

export default function joinConjurePreviewActivity(secret) {
  let applicationId;
  let frameId;
  ({ applicationId, frameId } = secret);
  secret = secret.secret;
  const obj = conjurePreviewSurface;
  const conjureBuilderPreviewFrame = obj.getConjureBuilderPreviewFrame(applicationId);
  if (frameId == null) {
    let id = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      id = conjureBuilderPreviewFrame.id;
    }
    frameId = id;
  }
  let flag = null != frameId;
  if (flag) {
    const obj3 = { type: "ACTIVITY_JOIN", applicationId, parentApplicationId: null, frameId, secret, intent: ActivityIntent.PLAY, embedded: true };
    const obj2 = DispatcherDefault;
    obj2.dispatch(obj3);
    flag = true;
  }
  return flag;
};
