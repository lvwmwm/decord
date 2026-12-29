// Module ID: 16986
// Function ID: 16987
// Name: voiceChannelChat
// Dependencies: [6084, 1071, 14823, 16987, 7963, 2]

// Module 16986 (voiceChannelChat)
import Constants2 from "Constants" /* 6084 */;
import RPCErrorDefault from "RPCError" /* 7963 */;
import createRpcJoiSchemaObjectDefault from "createRpcJoiSchemaObject" /* 14823 */;
import toggleVoiceChannelChat from "toggleVoiceChannelChat" /* 16987 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const RPC_LOCAL_SCOPE = Constants2.RPC_LOCAL_SCOPE;
const RPCErrors = Constants.RPCErrors;
let obj = {
  scope: RPC_LOCAL_SCOPE,
  validation(boolean) {
    const obj = createRpcJoiSchemaObjectDefault(boolean);
    const obj2 = { open: boolean.boolean() };
    return obj.keys(obj2);
  },
  handler(args) {
    const open = args.args.open;
    const obj = toggleVoiceChannelChat;
    const result = obj.toggleVoiceChannelChat(open);
    if (null == result) {
      const self = this;
      const self2 = this;
      const obj3 = { errorCode: RPCErrors.INVALID_CHANNEL };
      const tmp6 = new RPCErrorDefault(obj3, "Not connected to a guild voice channel");
      throw tmp6;
    } else {
      const obj5 = { channel_id: null, chat_open: null };
      ({ channelId: obj2.channel_id, chatOpen: obj2.chat_open } = result);
      return obj5;
    }
  }
};
let result = size.fileFinishedImporting("modules/rpc/server/commands/voiceChannelChat.tsx");

export default { [Constants.RPCCommands.TOGGLE_VOICE_CHANNEL_CHAT]: obj };
