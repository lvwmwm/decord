// Module ID: 20127
// Function ID: 20128
// Name: GuildSettingsModalIntegrationSettings
// Dependencies: [19, 17, 5007, 8633, 21, 20128, 1112, 5101, 575, 7311, 6210, 6202, 20129, 6198, 7607, 5162, 5692, 6236, 5788, 1414, 5108, 8146, 6173, 2170, 7309, 20130, 5675, 8632, 504, 20062, 5310, 2]
// Exports: default

// Module 20127 (GuildSettingsModalIntegrationSettings)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl10 from "intl" /* 1112 */;
import native from "native" /* 5162 */;
import TableRowGroup4 from "TableRowGroup" /* 6198 */;
import TableRow4 from "TableRow" /* 6202 */;
import Pressables from "Pressables" /* 6210 */;
import TableRadioRow3 from "TableRadioRow" /* 7311 */;
import TableSwitchRow2 from "TableSwitchRow" /* 7607 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 8632 */;
import AssetRegistryDefault from "AssetRegistry" /* 20129 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5007 */;
import GuildSettingsStore from "GuildSettingsStore" /* 8633 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5101 */;
import size from "module_2" /* 2 */;

let integrations;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
function GraceOption(option) {
  const iter = option.option;
  const onPress = option.onPress;
  const obj = {
    value: iter.value,
    label: iter.label,
    legacyCompat_onPress() {
      return onPress(iter.value);
    },
    legacyCompat_selected: option.integration.expire_grace_period === iter.value
  };
  return metroRequire(TableRadioRow3.TableRadioRow, obj);
}
function ForceSyncIcon(isSyncing) {
  let Icon;
  let intl;
  let obj2;
  let tmp2Result;
  if (isSyncing.isSyncing) {
    tmp2Result = tmp2(ActivityIndicator, { animating: true, size: "small" });
  } else {
    const obj = { accessibilityRole: "button", accessibilityLabel: intl.string(intl10.t["+Josox"]), onPress: tmp, children: metroRequire(Icon, obj2) };
    const PressableOpacity = Pressables.PressableOpacity;
    intl = intl10.intl;
    obj2 = { source: AssetRegistryDefault };
    Icon = TableRow4.TableRow.Icon;
    tmp2Result = tmp2(PressableOpacity, obj);
  }
  return tmp2Result;
}
function TwitchEmoticonsRow(integration) {
  let TableSwitchRow;
  let intl;
  let intl2;
  let obj2;
  integration = integration.integration;
  const onPress = integration.onPress;
  const obj = { helperText: intl.string(intl10.t["7r4OKg"]), hasIcons: false, children: metroRequire(TableSwitchRow, obj2) };
  const TableRowGroup = TableRowGroup4.TableRowGroup;
  intl = intl10.intl;
  obj2 = { label: intl2.string(intl10.t.bZBLBs), value: Boolean(integration.enable_emoticons), onValueChange: onPress, disabled: integration.syncing };
  TableSwitchRow = TableSwitchRow2.TableSwitchRow;
  intl2 = intl10.intl;
  return metroRequire(TableRowGroup, obj);
}
const ActivityIndicator = react_native.ActivityIndicator;
({ jsx: metroRequire, jsxs: metroImportDefault, Fragment: metroImportAll } = Fragment);
let obj = { integrationLabel: { fontSize: 24 }, integrationIcon: { width: 48, height: 48, marginRight: 16 }, forceSyncIcon: { marginLeft: 10 }, value: { textAlign: "right" }, stackPadding: obj2 };
obj2 = { paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
const React4 = createStyles.createLegacyClassComponentStyles(obj);
const PureComponent = react.PureComponent;
class GuildSettingsModalIntegrationSettings extends PureComponent {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.handleExpireBehaviorChange = function handleExpireBehaviorChange(arg0) {
      let guildId;
      let integration;
      ({ guildId, integration } = require.props);
      const obj = GuildSettingsActionCreatorsDefault;
      obj.updateIntegration(guildId, integration.id, arg0, integration.expire_grace_period, integration.enable_emoticons);
    };
    applyArgumentsResult.handleExpireGracePeriodChange = function handleExpireGracePeriodChange(arg0) {
      let guildId;
      let integration;
      ({ guildId, integration } = require.props);
      const obj = GuildSettingsActionCreatorsDefault;
      obj.updateIntegration(guildId, integration.id, integration.expire_behavior, arg0, integration.enable_emoticons);
    };
    applyArgumentsResult.handleToggleEmotes = function handleToggleEmotes(arg0) {
      let guildId;
      let integration;
      ({ guildId, integration } = require.props);
      const obj = GuildSettingsActionCreatorsDefault;
      obj.updateIntegration(guildId, integration.id, integration.expire_behavior, integration.expire_grace_period, arg0);
    };
    applyArgumentsResult.handleSync = function handleSync() {
      let guildId;
      let integration;
      ({ guildId, integration } = require.props);
      const obj = GuildSettingsActionCreatorsDefault;
      obj.syncIntegration(guildId, integration.id);
    };
    return applyArgumentsResult;
  }
  render() {
    let RdUTrl;
    let Stack;
    let combined;
    let formatToPlainString;
    let intl;
    let intl3;
    let intl6;
    let intl7;
    let intl8;
    let items;
    let items1;
    let items2;
    let items3;
    let items4;
    let obj11;
    let obj12;
    let obj14;
    let obj2;
    let obj7;
    let prop;
    let stringResult;
    let tmp12;
    let tmp13;
    let tmp15;
    let tmp15Result2;
    let tmp27;
    const self = this;
    const iter = closure_9(this.context);
    const props = this.props;
    const integration = props.integration;
    const role_id = integration.role_id;
    let tmp = null;
    const theme = props.theme;
    if (null != role_id) {
      tmp = props.guildRoles[role_id];
    }
    let tmp2;
    if (null != tmp) {
      let obj = { label: intl.string(integration(1112).t.eBtNBa), trailing: closure_6(integration(5692).Text, obj2) };
      const TableRow = integration(6202).TableRow;
      intl = integration(1112).intl;
      obj2 = { style: iter.value, variant: "body-md/medium", color: "text-muted", children: tmp.name };
      tmp2 = closure_6(TableRow, obj);
    }
    if ("youtube" === integration.type) {
      const account = integration.account;
      let name;
      if (account != null) {
        name = account.name;
      }
      const intl2 = integration(1112).intl;
      stringResult = intl2.string(integration(1112).t.A5MiqO);
      RdUTrl = integration(1112).t["7lNtce"];
      combined = name;
      tmp12 = integration;
      tmp15 = integration;
    } else {
      const _HermesInternal = HermesInternal;
      combined = "twitch.tv/" + integration.name;
      const intl9 = integration(1112).intl;
      stringResult = intl9.string(integration(1112).t["S/WCrG"]);
      RdUTrl = integration(1112).t.RdUTrl;
      tmp12 = integration;
      tmp15 = integration;
      const obj4 = { integration, onPress: self.handleToggleEmotes };
      tmp13 = closure_6(TwitchEmoticonsRow, obj4);
    }
    const obj3 = self(6236);
    const value = obj3.get(integration.type);
    let tmp19Result = null;
    if (null != value) {
      const tmp16Result = self(5788);
      const makeSource = tmp15(1414).makeSource;
      tmp15(1414);
      const icon = value.icon;
      const obj5 = { source: makeSource(tmp15Result2.isThemeDark(theme) ? icon.darkPNG : icon.lightPNG), style: iter.integrationIcon };
      tmp15Result2 = tmp15(5108);
      tmp19Result = closure_6(tmp16Result, obj5);
    }
    const values = Object.values(tmp12(20128).IntegrationExpireGracePeriodTypes);
    const found = values.filter(function isInteger(item) {
      return Number.isInteger(item);
    });
    const mapped = found.map((value) => {
      let intl;
      const obj = { value, label: intl.formatToPlainString(integration(dependencyMap[6]).t.eGjmy5, obj2) };
      intl = integration(dependencyMap[6]).intl;
      return obj;
    });
    const obj6 = { style: { flex: 1 }, contentContainerStyle: items, children: closure_7(Stack, obj7) };
    items = [{ paddingTop: 16 }, self.props.contentContainerStyle];
    const Form = tmp15(8146).Form;
    obj7 = { style: iter.stackPadding, spacing: self(575).space.PX_24, children: items1 };
    Stack = tmp15(6173).Stack;
    const TableRowGroup = tmp15(6198).TableRowGroup;
    let str1;
    const TableRow2 = tmp15(6202).TableRow;
    const tmp23 = closure_8;
    if (integration.user != null) {
      str1 = str.toString();
    }
    items1 = [, , , , ];
    const obj8 = { hasIcons: true, children: closure_6(TableRow2, { label: str1, subLabel: combined, icon: tmp19Result }) };
    items1[0] = closure_6(TableRowGroup, obj8);
    const obj9 = { title: intl3.string(tmp15(1112).t.i17qFc), hasIcons: false, children: items2 };
    const TableRowGroup2 = tmp15(6198).TableRowGroup;
    intl3 = tmp15(1112).intl;
    const TableRow3 = tmp15(6202).TableRow;
    const intl4 = tmp15(1112).intl;
    let str2 = integration.subscriber_count;
    const format = intl4.format;
    if (str2 == null) {
      str2 = "";
    }
    const obj10 = { label: format(RdUTrl, { subscribers: str2 }), subLabel: formatToPlainString(prop, obj11), trailing: closure_6(tmp27, obj14) };
    const intl5 = tmp15(1112).intl;
    formatToPlainString = intl5.formatToPlainString;
    obj11 = { datetime: obj12.calendar() };
    prop = tmp15(1112).t["+42M+u"];
    let flag = integration.syncing;
    obj12 = self(2170)(integration.synced_at);
    tmp27 = ForceSyncIcon;
    if (flag == null) {
      flag = false;
    }
    const obj13 = { children: items4 };
    obj14 = { isSyncing: flag, onPress: self.handleSync };
    items2 = [closure_6(TableRow3, obj10), tmp2];
    items1[1] = closure_7(TableRowGroup2, obj9);
    const obj15 = { title: stringResult, value: integration.expire_behavior, onChange: self.handleExpireBehaviorChange, hasIcons: false, children: items3 };
    const TableRadioGroup = tmp15(7309).TableRadioGroup;
    const obj16 = { value: tmp15(20130).IntegrationExpireBehaviorTypes.REMOVE_ROLE, label: intl6.string(tmp15(1112).t["6kpw4i"]) };
    const TableRadioRow = tmp15(7311).TableRadioRow;
    intl6 = tmp15(1112).intl;
    items3 = [closure_6(TableRadioRow, obj16), ];
    const obj17 = { value: tmp15(20130).IntegrationExpireBehaviorTypes.KICK, label: intl7.string(tmp15(1112).t.fQUQIJ) };
    const TableRadioRow2 = tmp15(7311).TableRadioRow;
    intl7 = tmp15(1112).intl;
    items3[1] = closure_6(TableRadioRow2, obj17);
    items1[2] = closure_7(TableRadioGroup, obj15);
    const obj18 = {
      title: intl8.string(tmp15(1112).t.uiXMow),
      hasIcons: false,
      children: mapped.map((option, index) => {
        const obj = { integration, option, onPress: self.handleExpireGracePeriodChange };
        return metroRequire(GraceOption, obj, index);
      })
    };
    const TableRowGroup3 = tmp15(6198).TableRowGroup;
    intl8 = tmp15(1112).intl;
    items1[3] = closure_6(TableRowGroup3, obj18);
    items1[4] = tmp13;
    items4 = [closure_6(Form, obj6), closure_6(tmp15(5675).NavScrim, {})];
    return closure_7(tmp23, obj13);
  }
}
const prototype = GuildSettingsModalIntegrationSettings.prototype;
GuildSettingsModalIntegrationSettings.contextType = native.ThemeContext;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/native/GuildSettingsModalIntegrationSettings.tsx");

export default function ConnectedGuildSettingsModalIntegrationSettings(integrationId) {
  let guild;
  integrationId = integrationId.integrationId;
  const contentContainerStyle = integrationId.contentContainerStyle;
  const items = [GuildSettingsStore];
  const obj = integrationId(504);
  const stateFromStores = obj.useStateFromStores(items, () => guild.getGuild(), []);
  const items1 = [GuildSettingsStore];
  const items2 = [integrationId];
  const obj2 = integrationId(504);
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    integrations = GuildSettingsStore.getProps().integrations;
    let found;
    if (integrations != null) {
      found = integrations.find((id) => {
        let hasItem = id.id === closure_1_0;
        if (hasItem) {
          const SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS = integrationId(dependencyMap[29]).SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS;
          hasItem = SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS.includes(id.type);
        }
        return hasItem;
      });
    }
    return found;
  }, items2);
  const items3 = [GuildRoleStore];
  const obj3 = integrationId(504);
  const stateFromStores2 = obj3.useStateFromStores(items3, () => {
    let rolesSnapshot;
    if (null != stateFromStores) {
      rolesSnapshot = GuildRoleStore.getRolesSnapshot(tmp.id);
    }
    return rolesSnapshot;
  });
  let tmp5 = null;
  if (null != stateFromStores) {
    tmp5 = null;
    if (null != stateFromStores1) {
      tmp5 = null;
      if (null != stateFromStores2) {
        const obj4 = { guildId: stateFromStores.id, guildRoles: stateFromStores2, integration: stateFromStores1, theme: tmp4, contentContainerStyle };
        tmp5 = closure_6(GuildSettingsModalIntegrationSettings, obj4);
      }
    }
  }
  return tmp5;
};
