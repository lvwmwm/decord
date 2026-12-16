// Module ID: 21101
// Function ID: 21102
// Name: RoleSubscriptionSettingsDisabledContext
// Dependencies: [2, 21102]

// Module 21101 (RoleSubscriptionSettingsDisabledContext)
import CreatorMonetizationSettingsDisabledContext from "CreatorMonetizationSettingsDisabledContext" /* 21102 */;
import size from "module_2" /* 2 */;

const CreatorMonetizationSettingsDisabledContextDefault = CreatorMonetizationSettingsDisabledContext;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/RoleSubscriptionSettingsDisabledContext.tsx");

export default CreatorMonetizationSettingsDisabledContextDefault;
export const useRoleSubscriptionSettingsDisabled = CreatorMonetizationSettingsDisabledContext.useCreatorMonetizationSettingsDisabled;
export const RoleSubscriptionSettingsDisabledContextProvider = CreatorMonetizationSettingsDisabledContext.CreatorMonetizationSettingsDisabledContextProvider;
