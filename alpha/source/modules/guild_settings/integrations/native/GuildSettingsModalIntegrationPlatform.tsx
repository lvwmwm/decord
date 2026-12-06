// Module ID: 20466
// Function ID: 20467
// Name: GuildSettingsModalIntegrationPlatform
// Dependencies: [19, 17, 9175, 1071, 21, 5186, 575, 20398, 20368, 7420, 5903, 1416, 5193, 6890, 6799, 7653, 1113, 9174, 5615, 5739, 5698, 1505, 504, 5995, 8203, 2194, 8182, 5706, 5707, 7352, 2]
// Exports: default

// Module 20466 (GuildSettingsModalIntegrationPlatform)
import nativeDefault from "native" /* 575 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5615 */;
import AlertDefault from "Alert" /* 5739 */;
import PlatformsDefault from "Platforms" /* 7420 */;
import openUserSettings from "openUserSettings" /* 8203 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9174 */;
import GuildSettingsModalIntegrations from "GuildSettingsModalIntegrations" /* 20398 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9175 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let dependencyMap, navigation;

let c10;
let c9;
let closure_12;
let closure_4;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let obj2;
let tmp;
let unpackModuleId;
const intl6 = tmp(1113);
const AvatarUtils = tmp(1416);
const shared = tmp(5193);
const TableRow2 = tmp(6799);
const TableRowGroup2 = tmp(6890);
const TableSwitchRow2 = tmp(7653);
const IntegrationTypes = tmp(20368);
({ ActivityIndicator: closure_4, View: hasOwnProperty } = react_native);
({ GuildSettingsSections: metroImportDefault, HelpdeskArticles: metroImportAll, PlatformTypes: c9, UserSettingsSections: c10 } = Constants);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
let obj = { form: obj2, trailingWrapper: { flexDirection: "row", alignItems: "center" }, platformIcon: { width: 24, height: 24 } };
obj2 = { paddingTop: nativeDefault.space.PX_16 };
let closure_14 = createStyles.createStyles(obj);
const Component = react.Component;
class IntegrationItem extends Component {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.state = { enabled: applyArgumentsResult.props.integration.enabled };
    applyArgumentsResult.handleToggleEnabled = function handleToggleEnabled() {
      let guild;
      let intl;
      let intl4;
      let intl5;
      let stringResult;
      const props = guild.props;
      const tmp = guild;
      guild = props.guild;
      const integration = props.integration;
      if (!integration.syncing) {
        const setState = tmp.setState;
        if (integration.enabled) {
          setState({ enabled: false });
          const obj2 = {
            title: intl.string(intl6.t.emx3lN),
            body: stringResult,
            confirmText: intl4.string(intl6.t.R9GHya),
            cancelText: intl5.string(intl6.t["ETE/oC"]),
            onConfirm() {
                  const obj = GuildSettingsActionCreatorsDefault;
                  return obj.disableIntegration(guild.id, integration.id);
                },
            onCancel() {
                  return guild.setState({ enabled: true });
                },
            confirmColor: AlertDefault.Colors.RED,
            isDismissable: false
          };
          const show = actions_AlertActionCreatorsDefault.show;
          actions_AlertActionCreatorsDefault;
          intl = intl6.intl;
          if ("youtube" === integration.type) {
            const intl3 = tmp10(dependencyMap[16]).intl;
            stringResult = intl3.string(tmp10(dependencyMap[16]).t.anKQWU);
          } else {
            const intl2 = tmp10(dependencyMap[16]).intl;
            stringResult = intl2.string(tmp10(dependencyMap[16]).t["BW/xtn"]);
          }
          intl4 = tmp10(dependencyMap[16]).intl;
          intl5 = tmp10(dependencyMap[16]).intl;
          show(obj2);
        } else {
          setState({ enabled: true });
          let obj = GuildSettingsActionCreatorsDefault;
          obj.enableIntegration(guild.id, integration.type, integration.id);
        }
      }
    };
    return applyArgumentsResult;
  }
  static getDerivedStateFromProps(integration, enabled) {
    integration = integration.integration;
    enabled = enabled.enabled;
    let tmp = null;
    if (enabled) {
      tmp = null;
      if (false === integration.syncing) {
        tmp = null;
        if (integration.enabled !== enabled) {
          tmp = { enabled: integration.enabled };
          const obj = { enabled: integration.enabled };
        }
      }
    }
    return tmp;
  }
  render() {
    let closure_129_1;
    let intl;
    let items;
    let obj4;
    let styles;
    let syncing;
    let syncing2;
    let tmp18;
    let tmpResult2;
    const self = this;
    const props = this.props;
    const integration = props.integration;
    ({ onPress: closure_129_1, styles } = props);
    const tmp = require;
    const theme = props.theme;
    const SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS = GuildSettingsModalIntegrations.SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS;
    if (SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS.includes(integration.type)) {
      let combined;
      const type = integration.type;
      if (IntegrationTypes.IntegrationTypes.YOUTUBE === type) {
        const account = integration.account;
        let name;
        if (account != null) {
          name = account.name;
        }
        combined = name;
      } else if (IntegrationTypes.IntegrationTypes.TWITCH === type) {
        const _HermesInternal = HermesInternal;
        combined = "twitch.tv/" + integration.name;
      }
      const obj = PlatformsDefault;
      const value = obj.get(integration.type);
      let tmp12Result = null;
      const tmp8 = importDefault;
      if (null != value) {
        const tmp8Result = tmp8(5903);
        const makeSource = AvatarUtils.makeSource;
        AvatarUtils;
        const icon = value.icon;
        const obj2 = { source: makeSource(tmpResult2.isThemeDark(theme) ? icon.darkPNG : icon.lightPNG), style: styles.platformIcon };
        tmpResult2 = shared;
        tmp12Result = unpackModuleId(tmp8Result, obj2);
      }
      const TableRowGroup = TableRowGroup2.TableRowGroup;
      let str1;
      const TableRow = TableRow2.TableRow;
      const tmp15 = authStore2;
      if (integration.user != null) {
        str1 = str2.toString();
      }
      const obj3 = {
        label: str1,
        subLabel: combined,
        trailing: unpackModuleId(tmp18, obj4),
        arrow: integration.enabled && !integration.syncing,
        icon: tmp12Result,
        disabled: syncing2,
        onPress() {
            const enabled = integration.enabled && closure_1_1(tmp);
            return enabled;
          }
      };
      obj4 = { style: styles.trailingWrapper, children: syncing };
      syncing = integration.syncing;
      tmp18 = hasOwnProperty;
      if (syncing) {
        syncing = tmp16(React3, { animating: true, size: "small" });
      }
      let enabled = integration.enabled;
      syncing2 = !enabled;
      if (enabled) {
        syncing2 = integration.syncing;
      }
      const obj5 = { hasIcons: true, children: items };
      items = [unpackModuleId(TableRow, obj3), ];
      const _Boolean = Boolean;
      const obj6 = { value: Boolean(self.state.enabled), disabled: true === integration.syncing, onValueChange: self.handleToggleEnabled, label: intl.string(intl6.t.vQC6vR) };
      const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
      intl = intl6.intl;
      items[1] = unpackModuleId(TableSwitchRow, obj6);
      return tmp15(TableRowGroup, obj5);
    } else {
      return null;
    }
  }
}
const prototype = IntegrationItem.prototype;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/native/GuildSettingsModalIntegrationPlatform.tsx");

export default function GuildSettingsModalIntegrationPlatform(platformType) {
  let Stack;
  let found;
  let items3;
  let items4;
  let obj8;
  let obj9;
  let styles;
  let tmp3Result;
  let tmp3Result2;
  platformType = platformType.platformType;
  const closeGuildSettings = platformType.closeGuildSettings;
  const contentContainerStyle = platformType.contentContainerStyle;
  let obj = platformType(5698);
  const token = obj.useToken(closeGuildSettings(575).modules.mobile.TABLE_ROW_PADDING);
  const tmp5 = closure_14();
  dependencyMap = tmp5;
  let obj2 = platformType(1505);
  navigation = obj2.useNavigation();
  const items = [GuildSettingsStore];
  const obj3 = platformType(504);
  const stateFromStores = obj3.useStateFromStores(items, () => GuildSettingsStore.getGuild(), []);
  const theme = closeGuildSettings(5995)();
  const items1 = [GuildSettingsStore];
  const obj4 = platformType(504);
  const stateFromStores1 = obj4.useStateFromStores(items1, () => GuildSettingsStore.getProps().integrations);
  if (stateFromStores1 != null) {
    found = stateFromStores1.filter((type) => type.type === platformType);
  }
  const items2 = [navigation, platformType];
  const layoutEffect = navigation.useLayoutEffect(() => {
    const setOptions = navigation.setOptions;
    const obj = PlatformsDefault;
    const value = obj.get(platformType);
    let name;
    if (value != null) {
      name = value.name;
    }
    setOptions({ title: name });
  }, items2);
  if (null == stateFromStores) {
    return null;
  } else {
    let formatResult;
    function onConectTap() {
      closeGuildSettings();
      const obj = openUserSettings;
      const obj2 = { screen: constants.CONNECTIONS, isRootScreen: true };
      obj.openUserSettings(obj2);
    }
    if (constants3.YOUTUBE === platformType) {
      const intl = tmp(1113).intl;
      const format = intl.format;
      const obj5 = { connectAction: onConectTap, helpdeskArticle: tmp3Result.getArticleURL(constants2.YOUTUBE_INTEGRATION) };
      const v4OSAQ9 = tmp(1113).t["4OSAQ9"];
      tmp3Result = closeGuildSettings(2194);
      formatResult = format(v4OSAQ9, obj5);
    } else if (tmp16.TWITCH === platformType) {
      const intl2 = tmp(1113).intl;
      const format2 = intl2.format;
      const obj6 = { connectAction: onConectTap, helpdeskArticle: tmp3Result2.getArticleURL(constants2.TWITCH_INTEGRATION) };
      const ro1jEN = tmp(1113).t.ro1jEN;
      tmp3Result2 = closeGuildSettings(2194);
      formatResult = format2(ro1jEN, obj6);
    }
    const obj7 = { style: tmp5.form, contentContainerStyle, children: closure_12(Stack, obj8) };
    const Form = tmp(8182).Form;
    obj8 = { style: obj9, spacing: closeGuildSettings(575).space.PX_24, children: items3 };
    obj9 = { paddingHorizontal: token };
    Stack = tmp(5706).Stack;
    let mapped;
    const tmp13 = closure_13;
    if (found != null) {
      mapped = found.map((integration) => {
        let obj = {
          guild: stateFromStores,
          theme,
          integration,
          styles,
          onPress() {
            const obj = { integrationId: integration.id };
            navigation.push(metroImportDefault.INTEGRATION_SETTINGS, obj);
          }
        };
        return closure_1_11(IntegrationItem, obj, integration.id);
      });
    }
    items3 = [mapped, ];
    const obj10 = { children: items4 };
    const obj11 = { variant: "body-sm/medium", color: "text-muted", children: formatResult };
    items3[1] = closure_11(platformType(5707).Text, obj11);
    items4 = [closure_11(Form, obj7), closure_11(tmp(7352).NavScrim, {})];
    return closure_12(tmp13, obj10);
  }
};
