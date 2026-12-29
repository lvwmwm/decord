// Module ID: 17771
// Function ID: 17772
// Name: useVideoExternallyPaused
// Dependencies: [5836, 10253, 5543, 10103, 504, 5848, 1383, 2]
// Exports: useVideoExternallyPaused

// Module 17771 (useVideoExternallyPaused)
import get_initialized from "get initialized" /* 504 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import useAlertStore from "useAlertStore" /* 5848 */;
import VideoQuestUtils from "VideoQuestUtils" /* 10103 */;
import ContextMenuState from "ContextMenuState" /* 10253 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/VideoQuestModal/hooks/useVideoExternallyPaused.tsx");

export function useVideoExternallyPaused(id, arg1) {
  let key;
  const obj = ContextMenuState;
  const activeContextMenu = obj.useActiveContextMenu();
  const obj2 = NavigationRouteUtils;
  const openModalKey = obj2.useOpenModalKey();
  const obj3 = VideoQuestUtils;
  const videoQuestModalKey = obj3.getVideoQuestModalKey(id);
  const items = [ActionSheetStore];
  const obj4 = get_initialized;
  const stateFromStores = obj4.useStateFromStores(items, () => key.getKey());
  const obj5 = useAlertStore;
  const tmp5 = obj5.useAlertStore((alerts) => alerts.alerts).length > 0;
  const obj6 = PlatformUtils;
  const tmp6 = obj6.isIOS() && arg1 || null != stateFromStores || null != activeContextMenu || openModalKey !== videoQuestModalKey || tmp5;
  return tmp6;
}
