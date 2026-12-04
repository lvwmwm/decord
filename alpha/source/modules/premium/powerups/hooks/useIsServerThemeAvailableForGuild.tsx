// Module ID: 15154
// Function ID: 15155
// Name: useIsServerThemeAvailableForGuild
// Dependencies: [15155, 2]
// Exports: default

// Module 15154 (useIsServerThemeAvailableForGuild)
import GuildThemeResolver from "GuildThemeResolver" /* 15155 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  const obj = GuildThemeResolver;
  return null != obj.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
};
