// Module ID: 20403
// Function ID: 20404
// Name: conjureAppPictureInPictureActions
// Dependencies: [5577, 5578, 1114, 4497, 15152, 19899, 14271, 14272, 14274, 7872, 14305, 2]
// Exports: showConjureAppPictureInPictureActions

// Module 20403 (conjureAppPictureInPictureActions)
import _modDef4497 from "module_4497" /* 4497 */;
import FramesConstants from "FramesConstants" /* 5578 */;
import Sheet_showSimpleActionSheet from "Sheet/showSimpleActionSheet" /* 7872 */;
import closeFrameDefault from "closeFrame" /* 14274 */;
import EmbeddedAppShimExperiment from "EmbeddedAppShimExperiment" /* 14305 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 19899 */;
import FramesStore from "FramesStore" /* 5577 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let tmp3;
const getConjureAppSoundButtonDefault = tmp3(14271);
function getConjureAppPictureInPictureActions(id, appName, arg2) {
  let intl;
  let intl2;
  let obj2;
  _require = id;
  let obj = {
    label: intl.formatToPlainString(_modDef4497.dPf03z, obj2),
    IconComponent: require("WindowLaunchIcon").WindowLaunchIcon,
    onPress() {
      const obj = conjureBackgroundFrames;
      return obj.returnToConjureFrameSurface(id);
    }
  };
  intl = require("intl").intl;
  const items = [obj];
  obj2 = { appName };
  const tmp4 = arg2;
  if (tmp4) {
    items.push(getConjureAppSoundButtonDefault(id.id, id.data.userMuted));
  }
  const push = items.push;
  const obj3 = {
    label: intl2.string(require("intl").t.VkMnR2),
    IconComponent: require("DoorExitIcon").DoorExitIcon,
    isDestructive: true,
    onPress() {
      return closeFrameDefault(id.id);
    }
  };
  intl2 = tmp(1114).intl;
  push(obj3);
  return items;
}
const asLaunched = FramesConstants.asLaunched;
const ConjureAppPictureInPicture = "ConjureAppPictureInPicture";
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/conjureAppPictureInPictureActions.tsx");

export const CONJURE_APP_PICTURE_IN_PICTURE_LOCATION = "ConjureAppPictureInPicture";
export { getConjureAppPictureInPictureActions };
export function showConjureAppPictureInPictureActions(frameId, title) {
  let obj2;
  let obj3;
  const tmp = asLaunched(FramesStore.getFrame(frameId));
  if (null != tmp) {
    const obj = { key: "ConjureAppPictureInPicture", header: obj2, options: getConjureAppPictureInPictureActions(tmp, title, 2 === obj3.getEmbeddedAppShimVersion(ConjureAppPictureInPicture)), hasIcons: true };
    obj2 = { title };
    const showSimpleActionSheet = Sheet_showSimpleActionSheet.showSimpleActionSheet;
    Sheet_showSimpleActionSheet;
    obj3 = EmbeddedAppShimExperiment;
    const result = showSimpleActionSheet(obj);
  }
}
