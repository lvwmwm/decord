// Module ID: 14647
// Function ID: 14648
// Name: GuildProfileCreateTagUpsell
// Dependencies: [19, 17, 21, 5242, 14648, 14650, 14651, 5671, 14652, 7693, 5762, 1113, 2]
// Exports: default

// Module 14647 (GuildProfileCreateTagUpsell)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7693 */;
import GuildTagAnalytics from "GuildTagAnalytics" /* 14651 */;
import openGuildTagCreateFlowDefault from "openGuildTagCreateFlow" /* 14652 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5242 */;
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
  let obj = guildId(14648);
  const guildTagCreationUpsell = obj.useGuildTagCreationUpsell(GuildProfileCreateTagUpsell_str, creatableGuilds(14650));
  creatableGuilds = guildTagCreationUpsell.creatableGuilds;
  let tmp5 = null;
  if (guildTagCreationUpsell.isUpsellVisible) {
    ({ variant: "body-md/medium", color: "text-muted", children: intl.string(guildId(1113).t.J0YWRq) });
    const Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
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
