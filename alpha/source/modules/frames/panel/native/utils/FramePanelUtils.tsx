// Module ID: 20336
// Function ID: 20337
// Name: FramePanelUtils
// Dependencies: [5349, 5350, 5352, 504, 2]
// Exports: isFramePanelFullscreen, useIsActivityPanelFullscreen

// Module 20336 (FramePanelUtils)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5350 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5352 */;
import FramesStore from "FramesStore" /* 5349 */;
import size from "module_2" /* 2 */;

const asLaunched = FramesConstants.asLaunched;
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const result = size.fileFinishedImporting("modules/frames/panel/native/utils/FramePanelUtils.tsx");

export function isFramePanelFullscreen() {
  const tmp = asLaunched(FramesStore.getMainFrame());
  return null != tmp && tmp.data.activityPanelMode === ActivityPanelModes.PANEL;
}
export function useIsActivityPanelFullscreen() {
  let mainFrame;
  const items = [FramesStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => {
    const tmp = asLaunched(mainFrame.getMainFrame());
    return null != tmp && tmp.data.activityPanelMode === constants.PANEL;
  });
}
