// Module ID: 12021
// Function ID: 12022
// Name: ThreadNotificationSettingsBottomSheet
// Dependencies: [1113, 21, 11369, 7876, 7817, 1114, 7111, 8446, 7114, 2]
// Exports: default

// Module 12021 (ThreadNotificationSettingsBottomSheet)
import Fragment from "Fragment" /* 21 */;
import ThreadConstants from "ThreadConstants" /* 1113 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8446 */;
import size from "module_2" /* 2 */;

let setting;

let closure_3 = ThreadConstants.getThreadNotificationOptions;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/threads/native/components/ThreadNotificationSettingsBottomSheet.tsx");

export default function ThreadNotificationsBottomSheet(channel) {
  let arr;
  let intl;
  let intl2;
  channel = channel.channel;
  let obj = channel(11369);
  const threadNotificationSetting = obj.useThreadNotificationSetting(channel);
  const ActionSheet = channel(7876).ActionSheet;
  ({ title: intl.string(channel(1114).t.h850Ss) });
  const BottomSheetTitleHeader = channel(7817).BottomSheetTitleHeader;
  intl = channel(1114).intl;
  ({
    hasIcons: false,
    value: threadNotificationSetting,
    onChange(flags) {
      const obj = ThreadActionCreatorsDefault;
      const obj2 = { flags };
      return obj.setNotificationSettings(channel, obj2);
    },
    accessibilityLabel: intl2.string(channel(1114).t.h850Ss),
    children: arr.map((setting) => {
      setting = setting.setting;
      const label = setting.label;
      return jsx(channel(dependencyMap[8]).TableRadioRow, { value: setting, label }, "" + setting);
    })
  });
  const TableRadioGroup = channel(7111).TableRadioGroup;
  intl2 = channel(1114).intl;
  arr = closure_3();
  return <ActionSheet header={null}>{null}</ActionSheet>;
};
