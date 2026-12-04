// Module ID: 15071
// Function ID: 15072
// Name: maybeConvertPrivateChannel
// Dependencies: [5067, 8418, 7982, 2]
// Exports: default

// Module 15071 (maybeConvertPrivateChannel)
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 7982 */;
import FakePlaceholderPrivateChannel from "FakePlaceholderPrivateChannel" /* 8418 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/private_channel_creation/maybeConvertPrivateChannel.tsx");

export default function maybeConvertPrivateChannel(arg0) {
  if (arg0 !== FakePlaceholderPrivateChannel.FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID) {
    return null;
  } else {
    const channel = ChannelStore.getChannel(arg0);
    let ensurePrivateChannelResult = null;
    if (null != channel) {
      const obj = ChannelActionCreatorsDefault;
      ensurePrivateChannelResult = obj.ensurePrivateChannel(channel.recipients);
    }
    return ensurePrivateChannelResult;
  }
};
