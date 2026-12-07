// Module ID: 8222
// Function ID: 8223
// Name: ForumPostAnalyticsManager
// Dependencies: [6111, 502, 5035, 7563, 11, 8223, 2]

// Module 8222 (ForumPostAnalyticsManager)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import ForumUtils from "ForumUtils" /* 8223 */;
import ActiveThreadsStore from "ActiveThreadsStore" /* 6111 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7563 */;
import size from "module_2" /* 2 */;

class ForumPostAnalyticsManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.readStateSnapshots = {};
    applyArgumentsResult.actions = {
      CHANNEL_SELECT(arg0) {
        return require.handleChannelSelect(arg0);
      },
      THREAD_CREATE(arg0) {
        return require.handleThreadCreate(arg0);
      }
    };
    applyArgumentsResult.handleChannelSelect = function handleChannelSelect(channelId) {
      channelId = channelId.channelId;
      if (null != channelId) {
        const channel = ChannelStore.getChannel(channelId);
        const tmp2 = null != channel && channel.isForumLikeChannel();
        if (tmp2) {
          require.readStateSnapshots = {};
          require.processForumChannel(channel.guild_id, channelId);
        }
      }
    };
    applyArgumentsResult.processForumChannel = function processForumChannel(guild_id, channelId) {
      let readStateSnapshots;
      const threadsForParent = ActiveThreadsStore.getThreadsForParent(guild_id, channelId);
      let obj = SnowflakeUtilsDefault;
      const keys = obj.keys(threadsForParent);
      const item = keys.forEach((item) => {
        const obj = ForumUtils;
        const forumPostReadStatesById = obj.getForumPostReadStatesById(item);
        if (null != forumPostReadStatesById) {
          readStateSnapshots.readStateSnapshots[item] = forumPostReadStatesById;
        }
      });
    };
    applyArgumentsResult.getReadStateSnapshotAnalytics = function getReadStateSnapshotAnalytics(id) {
      return require.readStateSnapshots[id];
    };
    return applyArgumentsResult;
  }
  handleThreadCreate(channel) {
    let tmp2;
    channel = channel.channel;
    if (channel.isForumPost()) {
      const self = this;
      const obj = { isNew: tmp2, hasUnreads: tmp2 };
      tmp2 = channel.ownerId !== AuthenticationStore.getId();
      this.readStateSnapshots[channel.id] = obj;
    }
  }
}
const prototype = ForumPostAnalyticsManager.prototype;
const forumPostAnalyticsManager = new ForumPostAnalyticsManager();
const result = size.fileFinishedImporting("modules/forums/tracking/ForumPostAnalyticsManager.tsx");

export default forumPostAnalyticsManager;
