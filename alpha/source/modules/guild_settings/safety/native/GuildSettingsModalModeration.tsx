// Module ID: 20402
// Function ID: 20403
// Name: GuildSettingsModalModeration
// Dependencies: [19, 5056, 5060, 5121, 9184, 1071, 21, 5189, 575, 504, 11588, 9183, 5710, 6894, 1113, 2194, 7658, 8042, 5250, 6831, 7859, 6892, 16776, 6895, 5711, 8190, 7356, 1505, 2]
// Exports: default

// Module 20402 (GuildSettingsModalModeration)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2194 */;
import GuildRecord from "GuildRecord" /* 5056 */;
import native from "native" /* 5250 */;
import Stack_Stack from "Stack/Stack" /* 5710 */;
import TableRadioRow2 from "TableRadioRow" /* 6895 */;
import HeaderActionButton2 from "HeaderActionButton" /* 7859 */;
import _mod8190 from "module_8190" /* 8190 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9183 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5060 */;
import PermissionStore from "PermissionStore" /* 5121 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9184 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let navigation;

let c10;
let c9;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let obj2;
let tmp2;
let tmp5;
let unpackModuleId;
const Text_Text = tmp2(5711);
const NavScrim = tmp5(7356);
function GuildSettingsOwnerConfiguredContentLevel(guild) {
  let TableSwitchRow;
  let format;
  let intl;
  let intl3;
  let items1;
  let iyQQ62;
  let obj6;
  let obj7;
  let obj8;
  guild = guild.guild;
  let DEFAULT = guild.ownerConfiguredContentLevel;
  if (DEFAULT == null) {
    DEFAULT = constants4.DEFAULT;
  }
  let obj = guild(504);
  const items = [GuildStore];
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guild.id));
  const tmp5 = closure_4(stateFromStores);
  let obj2 = guild(11588);
  const isAgeRestrictedServerSettingVisible = obj2.useIsAgeRestrictedServerSettingVisible(stateFromStores);
  const obj3 = guild(11588);
  const restrictedServerSettingNotice = obj3.useRestrictedServerSettingNotice(stateFromStores);
  let tmp10Result = null;
  if (isAgeRestrictedServerSettingVisible) {
    const obj4 = { spacing: nativeDefault.space.PX_8, children: items1 };
    const Stack = tmp2(5710).Stack;
    const obj5 = { title: intl.string(guild(1113).t.YJlvBM), hasIcons: false, description: format(iyQQ62, obj6), children: closure_12(TableSwitchRow, obj8) };
    const TableRowGroup = tmp2(6894).TableRowGroup;
    intl = tmp2(1113).intl;
    const intl2 = tmp2(1113).intl;
    format = intl2.format;
    obj6 = { helpArticleLink: obj7.getArticleURL(constants2.NSFW_SERVER_AGE_RESTRICTION) };
    iyQQ62 = tmp2(1113).t.iyQQ62;
    obj7 = HelpdeskUtilsDefault;
    obj8 = { label: intl3.string(guild(1113).t.N9xEJF), value: DEFAULT === constants4.AGE_RESTRICTED, onValueChange: tmp8, disabled: tmp5 };
    TableSwitchRow = tmp2(7658).TableSwitchRow;
    intl3 = tmp2(1113).intl;
    items1 = [closure_12(TableRowGroup, obj5, "filter-section"), ];
    let tmp12Result = null;
    const tmp10 = closure_13;
    const tmp12 = closure_12;
    if (null != restrictedServerSettingNotice) {
      const obj9 = { type: "info", message: restrictedServerSettingNotice, role: "none" };
      tmp12Result = tmp12(tmp2(8042).InlineNotice, obj9);
    }
    items1[1] = tmp12Result;
    tmp10Result = tmp10(Stack, obj4);
  }
  return tmp10Result;
}
let closure_4 = GuildRecord.isGuildAgeRestrictedByDiscord;
({ GuildFeatures: metroImportAll, HelpdeskArticles: c9, Permissions: c10, GuildNSFWContentLevel: unpackModuleId } = Constants);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let obj = { stack: obj2 };
obj2 = { paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
let closure_15 = createStyles.createLegacyClassComponentStyles(obj);
const PureComponent = react.PureComponent;
class GuildSettingsModalModeration extends PureComponent {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.handleSaveChanges = function handleSaveChanges() {
      const guild = require.props.guild;
      const obj = GuildSettingsActionCreatorsDefault;
      const obj2 = { verificationLevel: guild.verificationLevel, explicitContentFilter: guild.explicitContentFilter, ownerConfiguredContentLevel: guild.ownerConfiguredContentLevel };
      obj.saveGuild(guild.id, obj2);
    };
    return applyArgumentsResult;
  }
  componentDidMount() {
    this.updateNavigation();
  }
  componentDidUpdate(arg0) {
    this.updateNavigation(arg0);
  }
  updateNavigation(submitting) {
    let fn2;
    let hasChanges;
    const self = this;
    ({ submitting, hasChanges, navigation } = this.props);
    const tmp = null != submitting && submitting === submitting.submitting && hasChanges === submitting.hasChanges;
    if (!tmp) {
      let fn;
      const setOptions = navigation.setOptions;
      if (submitting) {
        fn = () => null;
      }
      let obj = { headerLeft: fn, headerRight: fn2 };
      if (submitting) {
        fn2 = () => closure_1_12(self(dependencyMap[19]).HeaderSubmittingIndicator, {});
      } else if (hasChanges) {
        fn2 = () => {
          let intl;
          const obj = { onPress: self.handleSaveChanges, text: intl.string(intl4.t["R3BPH+"]) };
          const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
          intl = intl4.intl;
          return authStore2(HeaderActionButton, obj);
        };
      }
      setOptions(obj);
    }
  }
  renderVerificationLevelSection() {
    let intl;
    let intl2;
    let verificationLevelOptions;
    const self = this;
    const guild = this.props.guild;
    let obj = {
      hasIcons: false,
      title: intl.string(self(1113).t.DpRdYK),
      description: intl2.format(self(1113).t.iuRk2j, {}),
      value: guild.verificationLevel,
      onChange(verificationLevel) {
        return self.handleVerificationLevelChange(verificationLevel);
      },
      children: verificationLevelOptions.map((item) => {
        let color;
        let desc;
        let disabled;
        let name;
        let obj3;
        let tmp5;
        let tmpResult;
        let value;
        ({ name, color, value } = item);
        ({ desc, disabled } = item);
        const obj = { value, label: tmpResult, subLabel: desc, disabled: tmp5 };
        tmpResult = name;
        const TableRadioRow = TableRadioRow2.TableRadioRow;
        if (null != color) {
          const obj2 = { variant: "body-md/semibold", style: obj3, children: name };
          obj3 = { color };
          tmpResult = tmp(Text_Text.Text, obj2);
        }
        const canManageGuild = self.props.canManageGuild;
        tmp5 = !canManageGuild;
        if (canManageGuild) {
          tmp5 = disabled;
        }
        return authStore2(TableRadioRow, obj, "level-" + value);
      })
    };
    const TableRadioGroup = self(6892).TableRadioGroup;
    intl = self(1113).intl;
    intl2 = self(1113).intl;
    let obj2 = self(16776);
    const features = guild.features;
    verificationLevelOptions = obj2.generateVerificationLevelOptions(features.has(constants.COMMUNITY));
    return closure_12(TableRadioGroup, obj, "level-section");
  }
  renderExplicitContentFilter() {
    let BI4ukC;
    let contentFilterOptions;
    let format;
    let intl;
    let obj2;
    let obj3;
    const self = this;
    const guild = this.props.guild;
    let obj = {
      hasIcons: false,
      title: intl.string(self(1113).t.bPgfJz),
      description: format(BI4ukC, obj2),
      value: guild.explicitContentFilter,
      onChange(explicitContentFilter) {
        return self.handleExplicitContentFilterChange(explicitContentFilter);
      },
      children: contentFilterOptions.map((value) => {
        let desc;
        let disabled;
        let name;
        let tmp2;
        value = value.value;
        ({ name, desc, disabled } = value);
        const canManageGuild = self.props.canManageGuild;
        const obj = { value, label: name, subLabel: desc, disabled: tmp2 };
        tmp2 = !canManageGuild;
        const TableRadioRow = TableRadioRow2.TableRadioRow;
        const tmp = authStore2;
        if (canManageGuild) {
          tmp2 = disabled;
        }
        return tmp(TableRadioRow, obj, "filter-" + value);
      })
    };
    const TableRadioGroup = self(6892).TableRadioGroup;
    intl = self(1113).intl;
    const intl2 = self(1113).intl;
    format = intl2.format;
    obj2 = { helpdeskArticle: obj3.getArticleURL(constants2.SAFE_DIRECT_MESSAGING) };
    BI4ukC = self(1113).t.BI4ukC;
    const features = guild.features;
    obj3 = HelpdeskUtilsDefault;
    const obj4 = self(16776);
    contentFilterOptions = obj4.generateContentFilterOptions(features.has(constants.COMMUNITY));
    return closure_12(TableRadioGroup, obj, "filter-section");
  }
  render() {
    let Stack;
    let guild;
    let hasChanges;
    let items;
    let items1;
    let items2;
    let obj2;
    const props = this.props;
    let canManageGuild = props.canManageGuild;
    ({ guild, hasChanges } = props);
    const obj = { contentContainerStyle: items, children: map1(Stack, obj2) };
    items = [{ paddingTop: 16 }, this.props.contentContainerStyle];
    const tmp = closure_15(this.context);
    const Form = _mod8190.Form;
    obj2 = { style: tmp.stack, spacing: nativeDefault.space.PX_24, children: items1 };
    Stack = Stack_Stack.Stack;
    items1 = [this.renderVerificationLevelSection(), this.renderExplicitContentFilter(), ];
    const tmp3 = gesture;
    if (canManageGuild) {
      const obj3 = { guild, hasChanges };
      canManageGuild = tmp4(GuildSettingsOwnerConfiguredContentLevel, obj3);
    }
    const obj4 = { children: items2 };
    items1[2] = canManageGuild;
    items2 = [authStore2(Form, obj), authStore2(NavScrim.NavScrim, {})];
    return map1(tmp3, obj4);
  }
  componentWillUnmount() {
    if (this.props.hasChanges) {
      const obj = GuildSettingsActionCreatorsDefault;
      obj.cancelChanges(tmp.props.guild.id);
    }
  }
  handleVerificationLevelChange(verificationLevel) {
    const obj = GuildSettingsActionCreatorsDefault;
    const obj2 = { verificationLevel };
    obj.updateGuild(obj2);
  }
  handleExplicitContentFilterChange(explicitContentFilter) {
    const obj = GuildSettingsActionCreatorsDefault;
    const obj2 = { explicitContentFilter };
    obj.updateGuild(obj2);
  }
}
const prototype = GuildSettingsModalModeration.prototype;
GuildSettingsModalModeration.contextType = native.ThemeContext;
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/GuildSettingsModalModeration.tsx");

export default function ConnectedGuildSettingsModalModeration(contentContainerStyle) {
  let hasChanges;
  let submitting;
  let guild;
  contentContainerStyle = contentContainerStyle.contentContainerStyle;
  const obj = guild(1505);
  navigation = obj.useNavigation();
  const items = [GuildSettingsStore];
  const obj2 = guild(504);
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    props = props.getProps();
    return { guild: props.guild, submitting: props.submitting, hasChanges: props.hasChanges };
  });
  guild = stateFromStoresObject.guild;
  ({ submitting, hasChanges } = stateFromStoresObject);
  guild(504);
  [][0] = PermissionStore;
  let tmp5 = null;
  if (null != guild) {
    const obj3 = { navigation, guild, submitting, hasChanges, canManageGuild: tmp4, contentContainerStyle };
    tmp5 = closure_12(GuildSettingsModalModeration, obj3);
  }
  return tmp5;
};
