// Module ID: 20302
// Function ID: 20303
// Name: ForumManager
// Dependencies: [5003, 5010, 7522, 11344, 2]

// Module 20302 (ForumManager)
import ChannelConstants from "ChannelConstants" /* 5010 */;
import ForumPostDataLoader from "ForumPostDataLoader" /* 11344 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7522 */;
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
