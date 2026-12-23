// Module ID: 15059
// Function ID: 15060
// Name: GuildProfileCreateTagUpsell
// Dependencies: [19, 17, 21, 5396, 15060, 15062, 15063, 5832, 15064, 7859, 5923, 1114, 2]
// Exports: default

// Module 15059 (GuildProfileCreateTagUpsell)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7859 */;
import GuildTagAnalytics from "GuildTagAnalytics" /* 15063 */;
import openGuildTagCreateFlowDefault from "openGuildTagCreateFlow" /* 15064 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const Pressable = react_native.Pressable;
const jsx = Fragment.jsx;
let closure_5 = createStyles.createStyles({ upsell: { minHeight: 44, alignItems: "center", justifyContent: "center" } });
const GuildProfileCreateTagUpsell_str = "GuildProfileCreateTagUpsell";
let result = size.fileFinishedImporting("modules/guild_profile/native/components/GuildProfileCreateTagUpsell.tsx");

export default function GuildProfileCreateTagUpsell(guildId) {
  let intl;
  guildId = guildId.guildId;
  let creatableGuilds;
  let tmp3 = dependencyMap;
  const tmp = closure_5();
  let obj = guildId(15060);
  const guildTagCreationUpsell = obj.useGuildTagCreationUpsell(GuildProfileCreateTagUpsell_str, creatableGuilds(15062));
  creatableGuilds = guildTagCreationUpsell.creatableGuilds;
  let tmp5 = null;
  if (guildTagCreationUpsell.isUpsellVisible) {
    ({ variant: "body-md/medium", color: "text-muted", children: intl.string(guildId(1114).t.J0YWRq) });
    const Text = tmp2(5923).Text;
    intl = tmp2(1114).intl;
    tmp5 = <Pressable style={tmp.upsell} role="button" onPress={function handlePress() {
      const obj = GuildTagAnalytics;
      const result = obj.trackServerTagCreateClicked(GuildProfileCreateTagUpsell_str, false);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.hideActionSheet("GuildProfileActionSheet:" + guildId);
      const tmp3 = openGuildTagCreateFlowDefault;
      tmp3(creatableGuilds, AnalyticsLocationDefault.GUILD_PROFILE_GUILD_TAG_CREATE_UPSELL);
    }}>{null}</Pressable>;
  }
  return tmp5;
};
