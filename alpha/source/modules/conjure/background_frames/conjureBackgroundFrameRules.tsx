// Module ID: 12184
// Function ID: 12185
// Name: conjureBackgroundFrameRules
// Dependencies: [5249, 5579, 1196, 12174, 12175, 5580, 12185, 12177, 5581, 8009, 2]
// Exports: isBuilderPreviewFrame, shouldRunInBackgroundOnRelease

// Module 12184 (conjureBackgroundFrameRules)
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8009 */;
import validateConjureAppFrame from "validateConjureAppFrame" /* 12177 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 12185 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import FramesStore from "FramesStore" /* 5579 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import VoiceChannelAppStore from "VoiceChannelAppStore" /* 12174 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 12175 */;
import size from "module_2" /* 2 */;

const FrameIntent = FramesConstants.FrameIntent;
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureBackgroundFrameRules.tsx");

export function shouldRunInBackgroundOnRelease(frame) {
  let isConjureApplicationResult = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
  if (isConjureApplicationResult) {
    const obj = validateConjureAppFrame;
    isConjureApplicationResult = obj.isConjureApplication(frame.applicationId);
  }
  if (isConjureApplicationResult) {
    const id = frame.id;
    const mainFrame = FramesStore.getMainFrame();
    isConjureApplicationResult = (null == mainFrame || mainFrame.id === id) && null == EmbeddedActivitiesStore.getCurrentEmbeddedActivity();
    const tmp7 = (null == mainFrame || mainFrame.id === id) && null == EmbeddedActivitiesStore.getCurrentEmbeddedActivity();
  }
  let tmp9 = isConjureApplicationResult;
  if (tmp9) {
    let tmp11 = frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL;
    const tmp10 = require;
    if (tmp11) {
      const tmp10Result = tmp10(8009);
      tmp11 = !tmp10Result.isConjurePreviewSurface(frame.surface);
    }
    let isAppVisibleResult = !tmp11;
    if (tmp11) {
      isAppVisibleResult = VoiceChannelAppStore.isAppVisible(frame.surface.channelId, true);
    }
    tmp9 = isAppVisibleResult;
  }
  return tmp9;
}
export function isBuilderPreviewFrame(frame) {
  const obj = conjurePreviewSurface;
  let result = obj.isConjurePreviewSurface(frame.surface);
  if (!result) {
    const tmpResult = conjurePreviewSurface;
    result = tmpResult.isConjurePreviewOverlayFrame(frame);
  }
  if (!result) {
    result = frame.intent === FrameIntent.MAIN && frame.applicationId === ConjureBuilderPreviewStore.getLastBuilderPreviewApplicationId();
    const tmp5 = frame.intent === FrameIntent.MAIN && frame.applicationId === ConjureBuilderPreviewStore.getLastBuilderPreviewApplicationId();
  }
  return result;
}
