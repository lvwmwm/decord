// Module ID: 11252
// Function ID: 11253
// Name: guild/GuildUtils
// Dependencies: [6705, 6709, 2]
// Exports: handleJoinGuild

// Module 11252 (guild/GuildUtils)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6705 */;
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
