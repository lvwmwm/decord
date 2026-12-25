// Module ID: 15837
// Function ID: 15838
// Name: useIsServerThemeAvailableForGuild
// Dependencies: [15838, 2]
// Exports: default

// Module 15837 (useIsServerThemeAvailableForGuild)
import GuildThemeResolver from "GuildThemeResolver" /* 15838 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  const obj = GuildThemeResolver;
  return null != obj.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
};
