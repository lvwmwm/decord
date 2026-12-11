// Module ID: 10043
// Function ID: 10044
// Name: ScheduledMessageCardActionButtons
// Dependencies: [17, 21, 1113, 5969, 10036, 10044, 5980, 6979, 10045, 8100, 7909, 2]
// Exports: default, useScheduledMessageCardMenuItems

// Module 10043 (ScheduledMessageCardActionButtons)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl5 from "intl" /* 1113 */;
import AssetRegistryDefault from "AssetRegistry" /* 7909 */;
import IconButton2 from "IconButton" /* 8100 */;
import ScheduledMessagesUtils from "ScheduledMessagesUtils" /* 10036 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const View = react_native.View;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/scheduled_messages/native/ScheduledMessageCardActionButtons.tsx");

export default function ScheduledMessageCardActionButtons(isPendingRemoval) {
  isPendingRemoval = isPendingRemoval.isPendingRemoval;
  const menuItems = isPendingRemoval.menuItems;
  let merged = Object.assign(Object.assign(isPendingRemoval, Object.assign({ menuItems: 0, isPendingRemoval: 0 })));
  return <View>{jsx(isPendingRemoval(10045).ContextMenu, {
    items: menuItems,
    keyboardShouldPersistTaps: "handled",
    triggerOnTap: true,
    children(ref) {
      ref = ref.ref;
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      const IconButton = IconButton2.IconButton;
      const merged1 = Object.assign(merged);
      const intl = intl5.intl;
      return <IconButton ref={ref} variant="secondary" accessibilityLabel={intl.string(intl5.t.sHmiIC)} size="sm" disabled={isPendingRemoval} icon={AssetRegistryDefault} />;
    }
  })}</View>;
};
export function useScheduledMessageCardMenuItems(scheduledMessage) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  _require = scheduledMessage;
  let obj = {
    label: intl.string(require("intl").t.JLba51),
    IconComponent: require("SendMessageIcon").SendMessageIcon,
    action() {
      const obj = ScheduledMessagesUtils;
      return obj.sendScheduledMessageNow(scheduledMessage.scheduledMessageId);
    }
  };
  intl = require("intl").intl;
  const items = [obj, , , ];
  const obj2 = {
    label: intl2.string(require("intl").t.ZXE1s4),
    IconComponent: require("PencilIcon").PencilIcon,
    action() {
      const obj = ScheduledMessagesUtils;
      return obj.openScheduledMessageEditContentModal(scheduledMessage);
    }
  };
  intl2 = require("intl").intl;
  items[1] = obj2;
  const obj3 = {
    label: intl3.string(require("intl").t.SBcdAN),
    IconComponent: require("ClockIcon").ClockIcon,
    action() {
      const obj = ScheduledMessagesUtils;
      return obj.openRescheduleMessageActionSheet(scheduledMessage.scheduledMessageId, scheduledMessage.sendAtTimestamp, scheduledMessage.createArgs.channelId);
    }
  };
  intl3 = require("intl").intl;
  items[2] = obj3;
  const obj4 = {
    label: intl4.string(require("intl").t.O3sL8F),
    IconComponent: require("CircleXIcon").CircleXIcon,
    action() {
      const obj = ScheduledMessagesUtils;
      return obj.cancelScheduledMessage(scheduledMessage.scheduledMessageId);
    },
    variant: "destructive"
  };
  intl4 = require("intl").intl;
  items[3] = obj4;
  return items;
}
