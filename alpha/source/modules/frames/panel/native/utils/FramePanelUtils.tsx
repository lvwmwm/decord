// Module ID: 20429
// Function ID: 20430
// Name: FramePanelUtils
// Dependencies: [5434, 5435, 5437, 504, 2]
// Exports: isFramePanelFullscreen, useIsActivityPanelFullscreen

// Module 20429 (FramePanelUtils)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5435 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5437 */;
import FramesStore from "FramesStore" /* 5434 */;
import size from "module_2" /* 2 */;

const asLaunched = FramesConstants.asLaunched;
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const result = size.fileFinishedImporting("modules/frames/panel/native/utils/FramePanelUtils.tsx");

export function isFramePanelFullscreen() {
  const tmp = asLaunched(FramesStore.getMainFrame());
  return null != tmp && tmp.data.activityPanelMode === ActivityPanelModes.PANEL;
}
export function useIsActivityPanelFullscreen() {
  let constants;
  let mainFrame;
  const items = [FramesStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => {
    const tmp = asLaunched(mainFrame.getMainFrame());
    return null != tmp && tmp.data.activityPanelMode === constants.PANEL;
  });
}
