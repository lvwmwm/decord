// Module ID: 12182
// Function ID: 12183
// Name: LikelyAtoMoreTipsModalActionItems
// Dependencies: [19, 1392, 21, 504, 5596, 7111, 7020, 1114, 11347, 2]
// Exports: default

// Module 12182 (LikelyAtoMoreTipsModalActionItems)
import Fragment from "Fragment" /* 21 */;
import UserUtilsDefault from "UserUtils" /* 5596 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/ato_alerts/native/components/LikelyAtoMoreTipsModalActionItems.tsx");

export default function LikelyAtoMoreTipsModalActionItems(senderId) {
  let intl;
  let intl2;
  senderId = senderId.senderId;
  const handleMutePressed = senderId.handleMutePressed;
  let obj = senderId(504);
  const items = [UserStore];
  const items1 = [senderId];
  const stateFromStores = obj.useStateFromStores(items, () => UserStore.getUser(senderId), items1);
  const items2 = [stateFromStores];
  const memo = react.useMemo(() => {
    const obj = UserUtilsDefault;
    return obj.getName(stateFromStores);
  }, items2);
  const TableRowGroup = senderId(7111).TableRowGroup;
  ({ label: intl.formatToPlainString(senderId(1114).t["F/ID+9"], { username: memo }), subLabel: intl2.string(senderId(1114).t.w2ve0t), onPress: handleMutePressed, icon: null });
  const TableRow = senderId(7020).TableRow;
  intl = senderId(1114).intl;
  intl2 = senderId(1114).intl;
  return <TableRowGroup hasIcons>{null}</TableRowGroup>;
};
