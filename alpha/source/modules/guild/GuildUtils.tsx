// Module ID: 11607
// Function ID: 11608
// Name: guild/GuildUtils
// Dependencies: [6800, 6804, 2]
// Exports: handleJoinGuild

// Module 11607 (guild/GuildUtils)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6800 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let result = size.fileFinishedImporting("modules/guild/GuildUtils.tsx");

export function handleJoinGuild(guildId) {
  _require = guildId;
  if (null != guildId) {
    let obj = GuildActionCreatorsDefault;
    const joinGuildResult = obj.joinGuild(guildId);
    const nextPromise = joinGuildResult.then(() => {
      const obj = GuildActionCreatorsDefault;
      const result = obj.transitionToGuildSync(guildId);
    });
    nextPromise.catch(require("JoinGuildRefusedError").ignoreJoinGuildRefused);
  }
}
