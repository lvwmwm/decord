// Module ID: 19854
// Function ID: 19855
// Name: useIsDockCoveredByActivity
// Dependencies: [5381, 5384, 5382, 19808, 504, 2]
// Exports: default

// Module 19854 (useIsDockCoveredByActivity)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5382 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5384 */;
import ActivityPanelUtils from "ActivityPanelUtils" /* 19808 */;
import FramesStore from "FramesStore" /* 5381 */;
import size from "module_2" /* 2 */;

let mainFrame;

const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useIsDockCoveredByActivity.tsx");

export default function useIsDockCoveredByActivity() {
  const obj = ActivityPanelUtils;
  let isActivityPanelFullscreen = obj.useIsActivityPanelFullscreen();
  const items = [FramesStore];
  const obj2 = get_initialized;
  if (!isActivityPanelFullscreen) {
    isActivityPanelFullscreen = obj2.useStateFromStores(items, () => {
      mainFrame = mainFrame.getMainFrame();
      const tmp2 = isLaunched(mainFrame) && mainFrame.data.activityPanelMode === constants.PANEL;
      return tmp2;
    });
  }
  return isActivityPanelFullscreen;
};
