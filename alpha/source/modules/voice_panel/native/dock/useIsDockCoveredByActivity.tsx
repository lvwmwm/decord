// Module ID: 20469
// Function ID: 20470
// Name: useIsDockCoveredByActivity
// Dependencies: [5579, 5582, 5580, 20423, 504, 2]
// Exports: default

// Module 20469 (useIsDockCoveredByActivity)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import ActivityPanelUtils from "ActivityPanelUtils" /* 20423 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

let mainFrame;

const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useIsDockCoveredByActivity.tsx");

export default function useIsDockCoveredByActivity() {
  let constants;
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
