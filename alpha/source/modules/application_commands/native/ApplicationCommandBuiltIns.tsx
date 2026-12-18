// Module ID: 10086
// Function ID: 10087
// Name: application_commands/ApplicationCommandBuiltIns
// Dependencies: [5269, 1391, 6825, 2125, 8413, 1114, 5952, 10087, 8119, 6158, 2]

// Module 10086 (application_commands/ApplicationCommandBuiltIns)
import Server from "Server" /* 2125 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6158 */;
import ApplicationCommandConstants from "ApplicationCommandConstants" /* 6825 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8119 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8413 */;
import RelationshipStore from "RelationshipStore" /* 5269 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let BuiltInSectionId;
let obj = {
  id: "-15",
  untranslatedName: "leave",
  displayName: "leave",
  type: Server.ApplicationCommandType.CHAT,
  inputType: ApplicationCommandTypes.ApplicationCommandInputType.BUILT_IN,
  applicationId: BuiltInSectionId.BUILT_IN,
  predicate(channel) {
    channel = channel.channel;
    const tmp = null != channel && channel.isGroupDM();
    return tmp;
  },
  execute(arg0, channel) {
    let intl3;
    let intl4;
    channel = channel.channel;
    if (null != channel) {
      const obj4 = channel(5952);
      const channelName = obj4.computeChannelName(channel, UserStore, RelationshipStore);
      const intl5 = channel(1114).intl;
      const obj2 = { name: channelName };
      const formatToPlainStringResult = intl5.formatToPlainString(channel(1114).t.hJ5Ap4, obj2);
      const intl6 = channel(1114).intl;
      const obj3 = { name: channelName };
      let formatResult1 = intl6.format(channel(1114).t.SSIVOu, obj3);
      let formatToPlainStringResult1 = formatToPlainStringResult;
      intl6.format(channel(1114).t.SSIVOu, obj3);
      if (channel.isManaged()) {
        let intl = tmp5(1114).intl;
        let obj = { name: channelName };
        formatToPlainStringResult1 = intl.formatToPlainString(tmp5(1114).t.hVGjEW, obj);
        const intl2 = tmp5(1114).intl;
        const obj5 = { name: channelName };
        formatResult1 = intl2.format(tmp5(1114).t.IK1Qvs, obj5);
      }
      const obj6 = {
        title: formatToPlainStringResult1,
        body: formatResult1,
        confirmText: intl3.string(channel(1114).t["26C4oi"]),
        cancelText: intl4.string(channel(1114).t["ETE/oC"]),
        onConfirm(arg0) {
            try {
              const obj = ChannelActionCreatorsDefault;
              obj.closePrivateChannel(channel.id, undefined, arg0);
            } catch (err) {
              const sendBotMessage = MessageActionCreatorsDefault.sendBotMessage;
              const id = channel.id;
              MessageActionCreatorsDefault;
              const intl = require("intl").intl;
              sendBotMessage(id, intl.string(require("intl").t["YOsuT/"]));
            }
          }
      };
      const openLeaveGroupDMConfirmationAlert = channel(10087).openLeaveGroupDMConfirmationAlert;
      channel(10087);
      intl3 = tmp5(1114).intl;
      intl4 = tmp5(1114).intl;
      const result = openLeaveGroupDMConfirmationAlert(obj6);
    }
  }
};
BuiltInSectionId = ApplicationCommandConstants.BuiltInSectionId;
Object.defineProperty(obj, "untranslatedDescription", {
  get: () => {
    const intl = require("intl").intl;
    return intl.string(require("intl").t["26C4oi"]);
  },
  set: undefined
});
Object.defineProperty(obj, "displayDescription", {
  get: () => {
    const intl = require("intl").intl;
    return intl.string(require("intl").t["26C4oi"]);
  },
  set: undefined
});
const items = [obj];
let result = size.fileFinishedImporting("modules/application_commands/native/ApplicationCommandBuiltIns.tsx");

export default items;
