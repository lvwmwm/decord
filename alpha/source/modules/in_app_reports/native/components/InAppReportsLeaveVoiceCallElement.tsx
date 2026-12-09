// Module ID: 15049
// Function ID: 15050
// Name: InAppReportsLeaveVoiceCallElement
// Dependencies: [32, 19, 5107, 1071, 21, 5821, 504, 6817, 1113, 5725, 9065, 6037, 5584, 2]
// Exports: default

// Module 15049 (InAppReportsLeaveVoiceCallElement)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5584 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6037 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5107 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let _slicedToArray = _slicedToArray_mod;
const AnalyticEvents = Constants.AnalyticEvents;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsLeaveVoiceCallElement.tsx");

export default function LeaveVoiceCallElement(channel) {
  let _undefined;
  let c2;
  let closure_3;
  let intl2;
  let tmp4;
  channel = channel.channel;
  const reportId = channel.reportId;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let tmp = dependencyMap;
  const tmp2 = reportId(5821)(channel);
  [tmp4, c2] = _slicedToArray(react.useState(false), 2);
  const tmp3 = _slicedToArray(react.useState(false), 2);
  let obj = channel(504);
  const items = [SelectedChannelStore];
  if (!tmp4) {
    tmp4 = !obj.useStateFromStores(items, () => SelectedChannelStore.getVoiceChannelId() === channel.id);
  }
  _slicedToArray = tmp4;
  const TableRow = tmp5(6817).TableRow;
  const intl = tmp5(1113).intl;
  const obj3 = { variant: "body-xs/medium", color: "text-subtle", children: intl2.formatToPlainString(tmp5(1113).t["TUtm8/"], { channelName: tmp2 }) };
  const Text = tmp5(5725).Text;
  intl2 = tmp5(1113).intl;
  return <TableRow label={intl.string(channel(1113).t["UHz/AS"])} subLabel={null} icon={null} variant="danger" disabled={tmp4} onPress={function leaveCall() {
    const tmp = closure_3 || SelectedChannelStore.getVoiceChannelId() !== channel.id;
    if (!tmp) {
      const obj = SelectedChannelActionCreatorsDefault;
      obj.disconnect();
      const obj4 = { report_id: reportId, guild_id: null, channel_id: null };
      ({ guild_id: obj3.guild_id, id: obj3.channel_id } = channel);
      const obj2 = AppAnalyticsUtilsDefault;
      obj2.trackWithMetadata(AnalyticEvents.IAR_LEAVE_VOICE_CALL_BUTTON_CLICKED, obj4);
      _undefined(true);
    }
  }} />;
};
