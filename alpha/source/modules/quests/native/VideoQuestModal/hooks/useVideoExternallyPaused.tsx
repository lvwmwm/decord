// Module ID: 17748
// Function ID: 17749
// Name: useVideoExternallyPaused
// Dependencies: [5835, 10252, 5543, 10102, 504, 5847, 1383, 2]
// Exports: useVideoExternallyPaused

// Module 17748 (useVideoExternallyPaused)
import get_initialized from "get initialized" /* 504 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import useAlertStore from "useAlertStore" /* 5847 */;
import VideoQuestUtils from "VideoQuestUtils" /* 10102 */;
import ContextMenuState from "ContextMenuState" /* 10252 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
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
