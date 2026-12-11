// Module ID: 19557
// Function ID: 19558
// Name: GroupDMRow
// Dependencies: [19, 21, 5858, 10051, 1188, 10672, 5762, 19541, 2]
// Exports: default

// Module 19557 (GroupDMRow)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1188 */;
import useChannelNameDefault from "useChannelName" /* 5858 */;
import GroupDMAvatarDefault from "GroupDMAvatar" /* 10051 */;
import useRecipientsLabel from "useRecipientsLabel" /* 10672 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/search/native/components/list/rows/GroupDMRow.tsx");

export default function GroupDMRow(channel) {
  let accessibilityActions;
  let onAccessibilityAction;
  let trailing;
  channel = channel.channel;
  const onPress = channel.onPress;
  ({ trailing, onAccessibilityAction, accessibilityActions } = channel);
  let str = useChannelNameDefault(channel);
  const items = [channel.id, onPress];
  const callback = react.useCallback(() => {
    onPress(channel.id);
  }, items);
  GroupDMAvatarDefault;
  const tmp6 = <tmp4 size={native.AvatarSizes.LARGE_48} channel={channel} />;
  const obj2 = useRecipientsLabel;
  const recipientsLabel = obj2.useRecipientsLabel(channel);
  let tmp3Result;
  if (null != recipientsLabel) {
    const obj3 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: recipientsLabel };
    tmp3Result = tmp3(tmp5(5762).Text, obj3);
  }
  let str2 = str;
  const SearchListRow = tmp5(19541).SearchListRow;
  if (str == null) {
    str2 = "";
  }
  if (str == null) {
    str = "";
  }
  return <SearchListRow label={str2} icon={tmp6} onPress={callback} accessibilityLabel={str} subLabel={tmp3Result} trailing={trailing} accessibilityActions={accessibilityActions} onAccessibilityAction={onAccessibilityAction} />;
};
