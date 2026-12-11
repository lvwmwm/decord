// Module ID: 10042
// Function ID: 10043
// Name: ScheduledMessageCard
// Dependencies: [19, 17, 5091, 1071, 21, 5242, 575, 504, 1099, 5809, 10043, 6858, 1113, 10050, 6701, 10052, 10057, 5762, 10037, 10059, 10060, 2]

// Module 10042 (ScheduledMessageCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import ScheduledMessageUtils from "ScheduledMessageUtils" /* 10037 */;
import ForLaterCardStatusHeader2 from "ForLaterCardStatusHeader" /* 10059 */;
import CalendarPlusIcon from "CalendarPlusIcon" /* 10060 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
function ScheduledMessageCardStatusHeader(scheduledMessage) {
  let date;
  let isError;
  let stateMessage;
  scheduledMessage = scheduledMessage.scheduledMessage;
  const actions = scheduledMessage.actions;
  const obj = ScheduledMessageUtils;
  const messageForState = obj.getMessageForState(scheduledMessage.state);
  ({ isError, stateMessage } = messageForState);
  const obj2 = { IconComponent: CalendarPlusIcon.CalendarPlusIcon, label: stateMessage, isCritical: isError, lineClamp: 2, actions };
  const ForLaterCardStatusHeader = ForLaterCardStatusHeader2.ForLaterCardStatusHeader;
  const tmp4 = metroImportDefault;
  if (!isError) {
    const intl = tmp(1113).intl;
    const formatToPlainString = intl.formatToPlainString;
    const _Date = Date;
    const self = this;
    const self2 = this;
    const obj3 = { timestamp: date.valueOf() };
    const ZN3tIx = tmp(1113).t.ZN3tIx;
    date = new Date(scheduledMessage.sendAtTimestamp);
    stateMessage = formatToPlainString(ZN3tIx, obj3);
  }
  return tmp4(ForLaterCardStatusHeader, obj2);
}
const View = react_native.View;
const Routes = Constants.Routes;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { card: { gap: 16, marginBottom: 16 }, cardDivider: obj2, attachmentCount: { flexDirection: "row", alignItems: "center", gap: 4 }, pendingRemoval: { alignItems: "center", paddingVertical: 16 } };
obj2 = { marginHorizontal: -16, height: 1, alignSelf: "stretch", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let closure_9 = createStyles.createStyles(obj);
const memoResult = react.memo(function ScheduledMessageCard(scheduledMessage) {
  let intl2;
  let items3;
  let items4;
  let obj13;
  let obj5;
  let stringResult;
  let tmp6Result;
  scheduledMessage = scheduledMessage.scheduledMessage;
  const isPendingRemoval = scheduledMessage.isPendingRemoval;
  let stateFromStores;
  let scheduledMessageCardMenuItems;
  let tmp = closure_9();
  const items = [ChannelStore];
  const obj = scheduledMessage(stateFromStores[7]);
  stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(scheduledMessage.createArgs.channelId));
  const items1 = [stateFromStores];
  const callback = scheduledMessageCardMenuItems.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = router_utils;
      obj2.transitionTo(Routes.CHANNEL(stateFromStores.getGuildId(), stateFromStores.id));
      const arr = ModalActionCreatorsDefault;
      arr.pop();
    }
  }, items1);
  let obj2 = scheduledMessage(stateFromStores[10]);
  scheduledMessageCardMenuItems = obj2.useScheduledMessageCardMenuItems(scheduledMessage);
  if (null == stateFromStores) {
    return null;
  } else {
    let items2;
    let tmp8Result;
    if (isPendingRemoval) {
      items2 = [];
    } else {
      items2 = scheduledMessageCardMenuItems.map((label) => ({ name: label.label, label: label.label }));
    }
    const obj3 = {
      variant: "primary",
      border: "subtle",
      shadow: "none",
      style: tmp.card,
      onPress: callback,
      accessibilityActions: items2,
      accessibilityHint: stringResult,
      onAccessibilityAction(arg0) {
          let closure_0 = arg0;
          const tmp = isPendingRemoval;
          if (!tmp) {
            const found = scheduledMessageCardMenuItems.find((label) => label.label === nativeEvent.nativeEvent.actionName);
            if (found != null) {
              found.action();
            }
          }
        },
      children: items3
    };
    stringResult = undefined;
    const Card = tmp2(tmp3[11]).Card;
    if (!isPendingRemoval) {
      const intl = tmp2(tmp3[12]).intl;
      stringResult = intl.string(tmp2(tmp3[12]).t.X2x0MF);
    }
    const obj4 = { scheduledMessage, actions: closure_7(isPendingRemoval(stateFromStores[10]), obj5) };
    obj5 = { menuItems: scheduledMessageCardMenuItems, isPendingRemoval, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
    items3 = [closure_7(ScheduledMessageCardStatusHeader, obj4), , , ];
    const obj6 = { channel: stateFromStores, actions: null };
    items3[1] = closure_7(scheduledMessage(stateFromStores[13]).ForLaterCardHeader, obj6);
    const obj7 = { style: tmp.cardDivider };
    items3[2] = closure_7(View, obj7);
    if (isPendingRemoval) {
      const obj8 = { style: tmp.pendingRemoval, children: closure_7(scheduledMessage(stateFromStores[14]).ActivityIndicator, { size: "small" }) };
      tmp8Result = tmp8(tmp11, obj8);
    } else {
      const obj9 = { message: scheduledMessage.record, lineClamp: 10, maxHeight: 400, footer: tmp6Result };
      tmp6Result = undefined;
      const ForLaterMessageRow = tmp2(tmp3[15]).ForLaterMessageRow;
      if (scheduledMessage.attachmentUploads.length > 0) {
        const obj10 = { style: tmp.attachmentCount, children: items4 };
        const obj11 = { size: "xxs", color: isPendingRemoval(stateFromStores[6]).colors.TEXT_MUTED };
        const AttachmentIcon = tmp2(tmp3[16]).AttachmentIcon;
        items4 = [closure_7(AttachmentIcon, obj11), ];
        const obj12 = { variant: "body-sm/normal", color: "text-muted", children: intl2.format(scheduledMessage(stateFromStores[12]).t.ZJ1tPW, obj13) };
        const Text = tmp2(tmp3[17]).Text;
        intl2 = tmp2(tmp3[12]).intl;
        obj13 = { count: scheduledMessage.attachmentUploads.length };
        items4[1] = closure_7(Text, obj12);
        tmp6Result = tmp6(tmp11, obj10);
      }
      tmp8Result = tmp8(ForLaterMessageRow, obj9);
    }
    items3[3] = tmp8Result;
    return closure_8(Card, obj3);
  }
});
const result = size.fileFinishedImporting("modules/scheduled_messages/native/ScheduledMessageCard.tsx");

export default memoResult;
