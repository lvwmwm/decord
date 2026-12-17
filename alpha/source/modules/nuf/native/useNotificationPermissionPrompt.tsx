// Module ID: 19153
// Function ID: 19154
// Name: useNotificationPermissionPrompt
// Dependencies: [19, 5160, 5901, 5161, 13569, 504, 5163, 13582, 19154, 19156, 2]
// Exports: default

// Module 19153 (useNotificationPermissionPrompt)
import NotificationUtilsDefault from "NotificationUtils" /* 13582 */;
import react from "react" /* 19 */;
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 5160 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5901 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5161 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13569 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/nuf/native/useNotificationPermissionPrompt.tsx");

export default function useNotificationPermissionPrompt() {
  let connected;
  let stateFromStores;
  const items = [GatewayConnectionStore];
  const obj = stateFromStores(504);
  stateFromStores = obj.useStateFromStores(items, () => connected.isConnected());
  const items1 = [UserRequiredActionStore, LoginRequiredActionStore];
  const obj2 = stateFromStores(504);
  const stateFromStores1 = obj2.useStateFromStores(items1, () => stateFromStores1(dependencyMap[6])(LoginRequiredActionStore, UserRequiredActionStore));
  const items2 = [stateFromStores, stateFromStores1];
  const effect = react.useEffect(() => {
    const tmp = stateFromStores;
    if (tmp) {
      const tmp2 = stateFromStores1;
      if (!tmp2) {
        const tmp6 = NotificationUtilsDefault.shouldRequestNotification && !PushNotificationPermissionStore.promptSeen;
        if (tmp6) {
          const tmp4Result = NotificationUtilsDefault;
          const permission = tmp4Result.requestPermission();
          NotificationUtilsDefault.shouldRequestNotification = false;
        }
      }
    }
  }, items2);
  const obj3 = stateFromStores(19154);
  const guildOpenNudge = obj3.useGuildOpenNudge();
  const obj4 = stateFromStores(19156);
  const postCallDisconnectNudge = obj4.usePostCallDisconnectNudge();
};
