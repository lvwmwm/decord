// Module ID: 15389
// Function ID: 15390
// Name: useIsServerThemeAvailableForGuild
// Dependencies: [15390, 2]
// Exports: default

// Module 15389 (useIsServerThemeAvailableForGuild)
import GuildThemeResolver from "GuildThemeResolver" /* 15390 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  const obj = GuildThemeResolver;
  return null != obj.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
};
