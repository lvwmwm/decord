// Module ID: 18409
// Function ID: 18410
// Name: GuildRoleSubscriptionsUpsellActionSheet
// Dependencies: [19, 17, 1071, 5035, 21, 5189, 7599, 18410, 5711, 1113, 5725, 9183, 2]
// Exports: default

// Module 18409 (GuildRoleSubscriptionsUpsellActionSheet)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import intl5 from "intl" /* 1113 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5035 */;
import Text_Text from "Text/Text" /* 5711 */;
import components_Button_Button from "components/Button/Button" /* 5725 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7599 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9183 */;
import PremiumRoleUnavailableImage from "PremiumRoleUnavailableImage" /* 18410 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
const View = react_native.View;
const GuildSettingsSections = Constants.GuildSettingsSections;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles({ title: { marginTop: 24, textAlign: "center" }, description: { marginTop: 8, marginBottom: 24, textAlign: "center" }, dismissButton: { marginTop: 4 } });
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/guild_sidebar/GuildRoleSubscriptionsUpsellActionSheet.tsx");

export default function GuildRoleSubscriptionsUpsellActionSheet(arg0) {
  let Button2;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let obj6;
  ({ guildId: require, markAsDismissed: importDefault } = arg0);
  const tmp = closure_8();
  let obj = {
    startExpanded: true,
    onDismiss() {
      return importDefault(ContentDismissActionType.UNKNOWN);
    },
    children: items
  };
  const BottomSheet = Sheet_BottomSheet.BottomSheet;
  items = [closure_6(PremiumRoleUnavailableImage.PremiumRoleUnavailableImage, {}), , , , ];
  const obj2 = { style: tmp.title, accessibilityRole: "header", variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: intl.string(intl5.t.C0m4rQ) };
  const Text = Text_Text.Text;
  intl = intl5.intl;
  items[1] = closure_6(Text, obj2);
  const obj3 = { style: tmp.description, variant: "body-sm/medium", color: "text-default", children: intl2.string(intl5.t.zOHfEX) };
  const Text2 = Text_Text.Text;
  intl2 = intl5.intl;
  items[2] = closure_6(Text2, obj3);
  const obj4 = {
    onPress: function handleCheckItOut() {
      importDefault(ContentDismissActionType.UNKNOWN);
      const obj = GuildSettingsActionCreatorsDefault;
      obj.open(require, GuildSettingsSections.ROLE_SUBSCRIPTIONS);
    },
    text: intl3.string(intl5.t.OgQQbG)
  };
  const Button = components_Button_Button.Button;
  intl3 = intl5.intl;
  items[3] = closure_6(Button, obj4);
  const obj5 = { style: tmp.dismissButton, children: closure_6(Button2, obj6) };
  obj6 = {
    onPress() {
      return importDefault(ContentDismissActionType.UNKNOWN);
    },
    text: intl4.string(intl5.t.WAI6xu),
    variant: "secondary"
  };
  Button2 = components_Button_Button.Button;
  intl4 = intl5.intl;
  items[4] = closure_6(View, obj5);
  return closure_7(BottomSheet, obj);
};
