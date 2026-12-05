// Module ID: 14965
// Function ID: 14966
// Name: InAppReportsVoiceCallRemediations
// Dependencies: [19, 5057, 21, 504, 14966, 14967, 14968, 2]
// Exports: default

// Module 14965 (InAppReportsVoiceCallRemediations)
import InAppReportsRemediationsElementDefault from "InAppReportsRemediationsElement" /* 14966 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
function runImmediately(fn) {
  fn();
}
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsVoiceCallRemediations.tsx");

export default function VoiceCallRemediations(channel) {
  let leaveCall;
  let leaveGuild;
  let reportId;
  let tmp4Result;
  channel = channel.channel;
  ({ reportId, leaveCall, leaveGuild } = channel);
  const items = [GuildStore];
  const obj = channel(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(channel.guild_id));
  if (leaveCall) {
    const tmp4 = closure_5;
    const tmp6 = InAppReportsRemediationsElementDefault;
    if (leaveCall) {
      const obj2 = { channel, reportId };
      leaveCall = closure_4(tmp5(14967), obj2);
    }
    const items1 = [leaveCall, ];
    if (leaveGuild) {
      leaveGuild = null != stateFromStores;
    }
    if (leaveGuild) {
      const obj3 = { guild: stateFromStores, reportId, addCallback: runImmediately };
      leaveGuild = closure_4(tmp5(14968), obj3);
    }
    const obj4 = { children: items1 };
    items1[1] = leaveGuild;
    tmp4Result = tmp4(tmp6, obj4);
  } else {
    tmp4Result = null;
  }
  return tmp4Result;
};
