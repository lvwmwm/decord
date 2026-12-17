// Module ID: 15433
// Function ID: 15434
// Name: maybeConvertPrivateChannel
// Dependencies: [5167, 8545, 8105, 2]
// Exports: default

// Module 15433 (maybeConvertPrivateChannel)
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8105 */;
import FakePlaceholderPrivateChannel from "FakePlaceholderPrivateChannel" /* 8545 */;
import ChannelStore from "ChannelStore" /* 5167 */;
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
