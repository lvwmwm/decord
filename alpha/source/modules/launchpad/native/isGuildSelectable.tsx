// Module ID: 19824
// Function ID: 19825
// Name: isGuildSelectable
// Dependencies: [5043, 5771, 9024, 6049, 2]
// Exports: default

// Module 19824 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5043 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5771 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9024 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6049 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/launchpad/native/isGuildSelectable.tsx");

export default function isGuildSelectable(id) {
  let closure_0 = id;
  let tmp2 = !UserGuildSettingsStore.isMuted(id);
  UserGuildSettingsStore.isMuted(id);
  if (tmp2) {
    let hasUnreadResult = GuildReadStateStore.hasUnread(id);
    if (!hasUnreadResult) {
      const _Object = Object;
      let someResult = Object.keys(StageInstanceStore.getStageInstancesByGuild(id)).length > 0;
      if (!someResult) {
        const allApplicationStreams = ApplicationStreamingStore.getAllApplicationStreams();
        someResult = allApplicationStreams.some((guildId) => guildId.guildId === closure_0);
      }
      hasUnreadResult = someResult;
    }
    tmp2 = hasUnreadResult;
  }
  return tmp2;
};
