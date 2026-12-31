// Module ID: 19235
// Function ID: 19236
// Name: isGuildsBarGuildDataEqual
// Dependencies: [2]
// Exports: default

// Module 19235 (isGuildsBarGuildDataEqual)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guilds_bar/native/utils/isGuildsBarGuildDataEqual.tsx");

export default function isGuildsBarGuildDataEqual(icon, icon2) {
  return icon.icon === icon2.icon && icon.guildName === icon2.guildName;
};
