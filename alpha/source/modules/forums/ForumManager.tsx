// Module ID: 20268
// Function ID: 20269
// Name: ForumManager
// Dependencies: [5053, 5060, 7580, 11528, 2]

// Module 20268 (ForumManager)
import ChannelConstants from "ChannelConstants" /* 5060 */;
import ForumPostDataLoader from "ForumPostDataLoader" /* 11528 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;
import size from "module_2" /* 2 */;

const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
class ForumManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = { CHANNEL_PRELOAD: applyArgumentsResult.handleChannelPreload };
    return applyArgumentsResult;
  }
  handleChannelPreload(channelId) {
    channelId = channelId.channelId;
    if (!isStaticChannelRoute(channelId)) {
      const channel = ChannelStore.getChannel(channelId);
      const tmp3 = null != channel && channel.isForumLikeChannel();
      if (tmp3) {
        const obj2 = ForumPostDataLoader;
        obj2.preloadForumThreads(channel);
      }
    }
  }
}
const prototype = ForumManager.prototype;
const forumManager = new ForumManager();
const result = size.fileFinishedImporting("modules/forums/ForumManager.tsx");

export default forumManager;
