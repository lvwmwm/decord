// Module ID: 15647
// Function ID: 15648
// Name: maybeConvertPrivateChannel
// Dependencies: [5250, 8632, 8191, 2]
// Exports: default

// Module 15647 (maybeConvertPrivateChannel)
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8191 */;
import FakePlaceholderPrivateChannel from "FakePlaceholderPrivateChannel" /* 8632 */;
import ChannelStore from "ChannelStore" /* 5250 */;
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
