// Module ID: 20105
// Function ID: 20106
// Name: useIsDockCoveredByActivity
// Dependencies: [5434, 5437, 5435, 20059, 504, 2]
// Exports: default

// Module 20105 (useIsDockCoveredByActivity)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5435 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5437 */;
import ActivityPanelUtils from "ActivityPanelUtils" /* 20059 */;
import FramesStore from "FramesStore" /* 5434 */;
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
