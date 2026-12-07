// Module ID: 20197
// Function ID: 20198
// Name: ForumManager
// Dependencies: [5035, 5042, 7563, 11499, 2]

// Module 20197 (ForumManager)
import ChannelConstants from "ChannelConstants" /* 5042 */;
import ForumPostDataLoader from "ForumPostDataLoader" /* 11499 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7563 */;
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
