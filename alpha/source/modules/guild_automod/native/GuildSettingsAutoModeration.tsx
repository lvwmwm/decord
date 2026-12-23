// Module ID: 20902
// Function ID: 20903
// Name: GuildSettingsAutoModeration
// Dependencies: [32, 19, 20903, 20905, 1071, 21, 5398, 575, 20907, 1114, 1509, 20912, 20920, 8420, 5924, 5925, 2198, 8270, 6867, 7113, 7575, 2]
// Exports: default

// Module 20902 (GuildSettingsAutoModeration)
import nativeDefault from "native" /* 575 */;
import TableRowGroup2 from "TableRowGroup" /* 7113 */;
import GuildSettingsAutomodRuleStore from "GuildSettingsAutomodRuleStore" /* 20905 */;
import AutomodTriggerConfigs from "AutomodTriggerConfigs" /* 20907 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AutomodStore from "AutomodStore" /* 20903 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c10;
let c9;
let closure_12;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let unpackModuleId;
let _slicedToArray = _slicedToArray_mod;
({ useAutomodRulesList: closure_4, useAutomodRulesLoadFailed: hasOwnProperty, useSyncAutomodRulesEffect: metroRequire } = AutomodStore);
let closure_7 = GuildSettingsAutomodRuleStore.useAutomodEditingRuleState;
({ GuildSettingsSections: metroImportAll, HelpdeskArticles: c9 } = Constants);
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { stack: obj2, loading: obj3 };
obj2 = { marginTop: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
createStyles = createStyles.createStyles;
obj3 = { paddingVertical: nativeDefault.space.PX_24 };
let closure_13 = createStyles(obj);
const result = size.fileFinishedImporting("modules/guild_automod/native/GuildSettingsAutoModeration.tsx");

export default function GuildSettingsAutoModeration(guildId) {
  let Stack;
  let c3;
  let c4;
  let closure_1;
  let first;
  let format;
  let intl;
  let intl3;
  let intl4;
  let items;
  let items1;
  let items2;
  let mapped;
  let obj11;
  let obj4;
  let obj8;
  let obj9;
  let prop;
  let tmp6;
  guildId = guildId.guildId;
  let rulesByTriggerType;
  _slicedToArray = undefined;
  c4 = undefined;
  function renderTriggerType(guildId) {
    let triggerType = guildId;
    let items = rulesByTriggerType[guildId];
    if (items == null) {
      items = [];
    }
    if (0 === items.length) {
      let c0;
      const obj2 = {
        triggerType: guildId,
        onPress: () => {
            const arr = focused;
            if (focused.isFocused()) {
              if (null != triggerType) {
                c3(tmp);
              } else {
                c4(guildId, triggerType);
              }
              const obj = { triggerType };
              arr.push(metroImportAll.GUILD_AUTOMOD_RULE, obj);
            }
          }
      };
      return closure_1_10(closure_1(rulesByTriggerType[11]), obj2, guildId);
    } else {
      const mapped = items.map((rule) => {
        let obj = {
          triggerType,
          rule,
          onPress: () => {
            const arr = focused;
            if (focused.isFocused()) {
              if (null != triggerType) {
                c3(tmp);
              } else {
                c4(guildId, triggerType);
              }
              const obj = { triggerType };
              arr.push(metroImportAll.GUILD_AUTOMOD_RULE, obj);
            }
          }
        };
        triggerType = rule;
        return closure_2_10(focused(rulesByTriggerType[11]), obj, rule.id);
      });
      if (items.length < guildId(rulesByTriggerType[8]).triggerConfigs[guildId].perGuildMaxCount) {
        const tmp = closure_1_10;
        const push = mapped.push;
        let obj = {
          triggerType: guildId,
          onPress: () => {
                const arr = focused;
                if (focused.isFocused()) {
                  if (null != triggerType) {
                    c3(tmp);
                  } else {
                    c4(guildId, triggerType);
                  }
                  const obj = { triggerType };
                  arr.push(metroImportAll.GUILD_AUTOMOD_RULE, obj);
                }
              }
        };
        c0 = undefined;
        const _HermesInternal = HermesInternal;
        const tmp4 = closure_1(rulesByTriggerType[12]);
        let arr = push(closure_1_10(tmp4, obj, "" + guildId + "-add"));
      }
      return mapped;
    }
  }
  const contentContainerStyle = guildId.contentContainerStyle;
  let tmp = closure_13();
  const tmp2 = guildId;
  const tmp3 = rulesByTriggerType;
  let obj = guildId(rulesByTriggerType[10]);
  importDefault = obj.useNavigation();
  [first, tmp6] = closure_6(guildId);
  const tmp7 = renderTriggerType(guildId);
  rulesByTriggerType = c4(guildId).rulesByTriggerType;
  const tmp8 = closure_7();
  ({ setEditingRule: c3, createNewEditingRule: c4 } = tmp8);
  let obj2 = guildId(rulesByTriggerType[8]);
  const tmp10 = closure_11;
  const availableTriggerTypes = obj2.useAvailableTriggerTypes(guildId);
  const obj3 = { contentContainerStyle, children: tmp10(Stack, obj4) };
  const Form = guildId(rulesByTriggerType[13]).Form;
  obj4 = { style: tmp.stack, spacing: require("native").space.PX_24, children: items1 };
  Stack = guildId(rulesByTriggerType[14]).Stack;
  const obj5 = { children: items };
  const Stack2 = guildId(rulesByTriggerType[14]).Stack;
  const obj6 = { variant: "body-sm/normal", color: "text-default", children: intl.string(guildId(rulesByTriggerType[9]).t.EwuSCR) };
  const Text = guildId(rulesByTriggerType[15]).Text;
  intl = guildId(rulesByTriggerType[9]).intl;
  items = [closure_10(Text, obj6), ];
  const obj7 = { variant: "body-sm/normal", color: "text-default", children: format(prop, obj8) };
  const Text2 = guildId(rulesByTriggerType[15]).Text;
  let intl2 = guildId(rulesByTriggerType[9]).intl;
  format = intl2.format;
  obj8 = { helpUrl: obj9.getArticleURL(constants2.GUILD_AUTOMOD_BLOCKED_MESSAGE) };
  prop = guildId(rulesByTriggerType[9]).t["B+sgGt"];
  obj9 = require("HelpdeskUtils");
  items[1] = closure_10(Text2, obj7);
  items1 = [closure_11(Stack2, obj5), ];
  const tmp11 = closure_12;
  if (tmp7) {
    const obj10 = { type: "critical", role: "alert", message: intl3.string(tmp2(tmp3[9]).t.fEptJP), action: obj11 };
    const InlineNotice = tmp2(tmp3[17]).InlineNotice;
    intl3 = tmp2(tmp3[9]).intl;
    obj11 = { text: intl4.string(tmp2(tmp3[9]).t["7NqTJn"]), onPress: tmp6, loading: first };
    intl4 = tmp2(tmp3[9]).intl;
    mapped = tmp12(InlineNotice, obj10);
  } else if (first) {
    const obj12 = { style: tmp.loading };
    mapped = tmp12(tmp2(tmp3[18]).ActivityIndicator, obj12);
  } else {
    const _Object = Object;
    const entries = Object.entries(availableTriggerTypes);
    mapped = entries.map((item) => {
      let arr;
      let tmp;
      [tmp, arr] = item;
      let tmp5Result = null;
      if (0 !== arr.length) {
        let stringResult;
        const TableRowGroup = TableRowGroup2.TableRowGroup;
        const tmp5 = authStore;
        if (AutomodTriggerConfigs.AutomodTriggerCategory.MEMBERS === tmp) {
          const intl2 = tmp6(1114).intl;
          stringResult = intl2.string(tmp6(1114).t.sx4E5v);
        } else if (AutomodTriggerConfigs.AutomodTriggerCategory.CONTENT === tmp) {
          const intl = tmp6(1114).intl;
          stringResult = intl.string(tmp6(1114).t.fphZb0);
        }
        const obj = { title: stringResult, hasIcons: true, children: arr.map(renderTriggerType) };
        tmp5Result = tmp5(TableRowGroup, obj, tmp);
      }
      return tmp5Result;
    });
  }
  const obj13 = { children: items2 };
  items1[1] = mapped;
  items2 = [closure_10(Form, obj3), closure_10(tmp2(tmp3[20]).NavScrim, {})];
  return tmp10(tmp11, obj13);
};
