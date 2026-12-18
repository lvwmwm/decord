// Module ID: 17554
// Function ID: 17555
// Name: useVideoExternallyPaused
// Dependencies: [5765, 10161, 5472, 10011, 504, 5777, 1382, 2]
// Exports: useVideoExternallyPaused

// Module 17554 (useVideoExternallyPaused)
import get_initialized from "get initialized" /* 504 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import useAlertStore from "useAlertStore" /* 5777 */;
import VideoQuestUtils from "VideoQuestUtils" /* 10011 */;
import ContextMenuState from "ContextMenuState" /* 10161 */;
import ActionSheetStore from "ActionSheetStore" /* 5765 */;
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
