// Module ID: 19006
// Function ID: 19007
// Name: useNotificationPermissionPrompt
// Dependencies: [19, 5060, 5790, 5061, 13200, 504, 5063, 13213, 19007, 19009, 2]
// Exports: default

// Module 19006 (useNotificationPermissionPrompt)
import NotificationUtilsDefault from "NotificationUtils" /* 13213 */;
import react from "react" /* 19 */;
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 5060 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5790 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5061 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13200 */;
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
  const obj3 = stateFromStores(19007);
  const guildOpenNudge = obj3.useGuildOpenNudge();
  const obj4 = stateFromStores(19009);
  const postCallDisconnectNudge = obj4.usePostCallDisconnectNudge();
};
