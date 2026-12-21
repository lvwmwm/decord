// Module ID: 20623
// Function ID: 20624
// Name: ForumManager
// Dependencies: [5151, 5157, 7687, 11906, 2]

// Module 20623 (ForumManager)
import ChannelConstants from "ChannelConstants" /* 5157 */;
import ForumPostDataLoader from "ForumPostDataLoader" /* 11906 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7687 */;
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
