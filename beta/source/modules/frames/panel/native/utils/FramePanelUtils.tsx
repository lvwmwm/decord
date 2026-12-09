// Module ID: 20229
// Function ID: 20230
// Name: FramePanelUtils
// Dependencies: [5383, 5384, 5386, 504, 2]
// Exports: isFramePanelFullscreen, useIsActivityPanelFullscreen

// Module 20229 (FramePanelUtils)
import get_initialized from "get initialized" /* 504 */;
import FramesConstants from "FramesConstants" /* 5384 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5386 */;
import FramesStore from "FramesStore" /* 5383 */;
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
