// Module ID: 20761
// Function ID: 20762
// Name: GuildSettingsModalCommunityIntro
// Dependencies: [19, 17, 5113, 5174, 9247, 1071, 21, 5242, 575, 11202, 1113, 5762, 11162, 5975, 1506, 504, 9246, 20762, 2195, 5776, 20769, 5952, 7409, 2]
// Exports: default

// Module 20761 (GuildSettingsModalCommunityIntro)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9246 */;
import EnableCommunityModalActionCreatorsDefault from "EnableCommunityModalActionCreators" /* 20769 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildStore from "GuildStore" /* 5113 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9247 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let navigation;

let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_4;
let hasOwnProperty;
let map1;
let obj2;
let obj3;
let unpackModuleId;
function FeatureCard(arg0) {
  let body;
  let header;
  let icon;
  let items;
  let items1;
  ({ icon, header, body } = arg0);
  const tmp = closure_16();
  const obj = { style: tmp.featureCard, children: items };
  items = [, ];
  const obj2 = { style: tmp.featureIcon, children: icon() };
  items[0] = map1(React3, obj2);
  const obj3 = { style: tmp.featureDescription, children: items1 };
  items1 = [map1(Text_Text.Heading, { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: header }), map1(Text_Text.Text, { variant: "body-sm/medium", color: "text-default", children: body })];
  items[1] = gesture(React3, obj3);
  return gesture(React3, obj);
}
({ View: closure_4, ScrollView: hasOwnProperty } = react_native);
({ HelpdeskArticles: c9, GuildFeatures: c10, GuildSettingsSections: unpackModuleId, Permissions: closure_12 } = Constants);
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { height: "100%" }, contentPadding: { padding: 16 }, header: { textAlign: "center", marginBottom: 8 }, body: { textAlign: "center", marginBottom: 24 }, details: { textAlign: "center", marginTop: 24 }, headerImage: { width: "100%" }, features: { marginTop: 32, marginBottom: 32 }, featureCard: obj2, featureIcon: obj3, featureDescription: { overflow: "hidden", flex: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, flex: 1, flexDirection: "row", padding: 16, borderRadius: nativeDefault.radii.sm, marginTop: 8, alignItems: "flex-start" };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, borderRadius: 40, marginRight: 16, padding: 8 };
let closure_16 = createStyles(obj);
const result = size.fileFinishedImporting("modules/guild_settings/community/native/GuildSettingsModalCommunityIntro.tsx");

export default function GuildSettingsModalCommunityIntro(contentContainerStyle) {
  let format;
  let intl;
  let intl10;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj10;
  let obj11;
  let obj16;
  let obj18;
  let onClose;
  let submitting;
  let v52EgsM;
  ({ guildId: require, onClose } = contentContainerStyle);
  navigation = undefined;
  contentContainerStyle = contentContainerStyle.contentContainerStyle;
  let tmp = closure_16();
  let obj = require("useNavigation");
  navigation = obj.useNavigation();
  let obj2 = require("get initialized");
  const items = [GuildStore];
  const stateFromStores = obj2.useStateFromStores(items, () => GuildStore.getGuild(require));
  const items1 = [PermissionStore];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items1, () => {
    const canResult = null != stateFromStores && PermissionStore.can(constants2.ADMINISTRATOR, tmp);
    return canResult;
  });
  const items2 = [GuildSettingsStore];
  const obj4 = require("get initialized");
  const stateFromStores2 = obj4.useStateFromStores(items2, () => submitting.isSubmitting());
  const items3 = [stateFromStores, stateFromStores2, navigation, onClose];
  const effect = stateFromStores.useEffect(() => {
    let tmp = !stateFromStores2;
    if (tmp) {
      let hasItem;
      if (stateFromStores != null) {
        const features = stateFromStores.features;
        hasItem = features.has(constants.COMMUNITY);
      }
      tmp = hasItem;
    }
    if (tmp) {
      const obj = GuildSettingsActionCreatorsDefault;
      obj.setSection(unpackModuleId.COMMUNITY);
      const obj2 = { onClose };
      const replaced = navigation.replace(unpackModuleId.COMMUNITY, obj2);
    }
  }, items3);
  const obj6 = { style: tmp.container, contentContainerStyle: items4, children: items5 };
  items4 = [tmp.contentPadding, contentContainerStyle];
  items5 = [, , , , , ];
  const obj5 = { children: items7 };
  const obj7 = { resizeMode: "contain", style: tmp.headerImage };
  items5[0] = closure_13(require("IntroHeaderIllustration").IntroHeaderIllustration, obj7);
  const obj8 = { style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: intl.string(require("intl").t["M/gBcA"]) };
  const Heading = require("Text/Text").Heading;
  intl = require("intl").intl;
  items5[1] = closure_13(Heading, obj8);
  const obj9 = { style: tmp.body, variant: "body-md/medium", color: "text-default", children: format(v52EgsM, obj10) };
  const Text = require("Text/Text").Text;
  const intl2 = require("intl").intl;
  format = intl2.format;
  obj10 = { helpdeskArticle: obj11.getArticleURL(constants.FRIEND_COMMUNITY_DISCOVERABLE_GUILD_TYPES) };
  v52EgsM = require("intl").t["52EgsM"];
  obj11 = onClose(navigation[18]);
  items5[2] = closure_13(Text, obj9);
  const obj12 = {
    text: intl3.string(require("intl").t.LhlgY9),
    onPress: function handlePress() {
      const tmp = stateFromStores1;
      if (tmp) {
        const obj2 = EnableCommunityModalActionCreatorsDefault;
        obj2.open();
      } else {
        const obj = ToastUtils;
        obj.communityAdminOnly();
      }
    },
    disabled: !stateFromStores1
  };
  const Button = require("components/Button/Button").Button;
  intl3 = require("intl").intl;
  items5[3] = closure_13(Button, obj12);
  const obj13 = { style: tmp.details, variant: "body-sm/medium", color: "text-default", children: intl4.string(require("intl").t.HgTI2N) };
  const Text2 = require("Text/Text").Text;
  intl4 = require("intl").intl;
  items5[4] = closure_13(Text2, obj13);
  const obj14 = {
    style: tmp.features,
    children: items6.map((item, index) => {
      const obj = {};
      const merged = Object.assign(item);
      return closure_1_13(FeatureCard, obj, index);
    })
  };
  const obj15 = {
    icon() {
      const obj = { color: onClose(navigation[8]).unsafe_rawColors.GREEN_360 };
      const AnalyticsIcon = require("AnalyticsIcon").AnalyticsIcon;
      return closure_1_13(AnalyticsIcon, obj);
    },
    header: intl5.string(require("intl").t.oVQF2y),
    body: intl6.format(require("intl").t.A6G7ak, obj16)
  };
  intl5 = require("intl").intl;
  intl6 = require("intl").intl;
  items6 = [obj15, , ];
  obj16 = {
    featureHook(children, arg1) {
      const obj = { variant: "body-sm/semibold", color: "mobile-text-heading-primary", children };
      return closure_1_13(require("Text/Text").Text, obj, arg1);
    }
  };
  const obj17 = {
    icon() {
      const obj = { color: onClose(navigation[8]).unsafe_rawColors.YELLOW_300 };
      const LightbulbIcon = require("LightbulbIcon").LightbulbIcon;
      return closure_1_13(LightbulbIcon, obj);
    },
    header: intl7.string(require("intl").t["0rJl9y"]),
    body: intl8.format(require("intl").t.XsCNky, obj18)
  };
  intl7 = require("intl").intl;
  intl8 = require("intl").intl;
  obj18 = {
    infoHook() {
      return null;
    },
    featureHook(children, arg1) {
      const obj = { variant: "body-sm/semibold", color: "mobile-text-heading-primary", children };
      return closure_1_13(require("Text/Text").Text, obj, arg1);
    }
  };
  items6[1] = obj17;
  const obj19 = {
    icon() {
      const obj = { color: onClose(navigation[8]).unsafe_rawColors.PLATFORM_PARTNER };
      const CircleInformationIcon = require("CircleInformationIcon").CircleInformationIcon;
      return closure_1_13(CircleInformationIcon, obj);
    },
    header: intl9.string(require("intl").t.W2kLJC),
    body: intl10.string(require("intl").t.hyNkHz)
  };
  intl9 = require("intl").intl;
  intl10 = require("intl").intl;
  items6[2] = obj19;
  items5[5] = closure_13(stateFromStores1, obj14);
  items7 = [closure_14(stateFromStores2, obj6), closure_13(require("NavScrim").NavScrim, {})];
  return closure_14(closure_15, obj5);
};
