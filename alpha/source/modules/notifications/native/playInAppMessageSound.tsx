// Module ID: 11388
// Function ID: 11389
// Name: playInAppMessageSound
// Dependencies: [11365, 11389, 1071, 1634, 11390, 2]
// Exports: playInAppMessageSound

// Module 11388 (playInAppMessageSound)
import Constants from "Constants" /* 1071 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import InAppMessageSoundsStore from "InAppMessageSoundsStore" /* 11389 */;
import NotificationSettingsStore from "NotificationSettingsStore" /* 11365 */;
import size from "module_2" /* 2 */;

let closure_3 = InAppMessageSoundsStore.isInAppMessageSoundsEnabled;
const InAppNotificationTypes = Constants.InAppNotificationTypes;
const message1 = "message1";
let timestamp = 0;
const result = size.fileFinishedImporting("modules/notifications/native/playInAppMessageSound.tsx");

export function playInAppMessageSound(notification) {
  if (notification.type === InAppNotificationTypes.MESSAGE) {
    const obj2 = MetaQuestUtils;
    const tmp8 = require;
    if (obj2.isMetaQuest()) {
      if (closure_3()) {
        const tmp3 = message1;
        if (!NotificationSettingsStore.isSoundDisabled(message1)) {
          const _Date = Date;
          timestamp = Date.now();
          if (timestamp - timestamp >= 1000) {
            const tmp8Result = tmp8(11390);
            tmp8Result.playSound(tmp3, 0.4);
          }
        }
      }
    }
  }
}
