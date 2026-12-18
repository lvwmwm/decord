// Module ID: 20693
// Function ID: 20694
// Name: FramePanelUtils
// Dependencies: [5508, 5509, 5511, 504, 2]
// Exports: isFramePanelFullscreen, useIsActivityPanelFullscreen

// Module 20693 (FramePanelUtils)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5509 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5511 */;
import FramesStore from "FramesStore" /* 5508 */;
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
