// Module ID: 11188
// Function ID: 11189
// Name: useConjureAppSettingsForm
// Dependencies: [109, 5, 32, 19, 17, 5329, 5262, 5330, 5340, 1392, 8066, 21, 5398, 575, 504, 5919, 11189, 11190, 11192, 1114, 4499, 11191, 11193, 11194, 11196, 6118, 11195, 7114, 11197, 7022, 7112, 7115, 11216, 11276, 11277, 7621, 7136, 11278, 5407, 5926, 7851, 5940, 10249, 8273, 5534, 8087, 11279, 7906, 7023, 7038, 6023, 5835, 11070, 11164, 11280, 2]
// Exports: default

// Module 11188 (useConjureAppSettingsForm)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import mergeProps from "mergeProps" /* 5534 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import react_native2 from "react-native" /* 5919 */;
import MoreHorizontalIcon from "MoreHorizontalIcon" /* 8087 */;
import IconButton2 from "IconButton" /* 8273 */;
import ChannelPickerActionSheetDefault from "ChannelPickerActionSheet" /* 11070 */;
import useConjureSettingPickerOptions from "useConjureSettingPickerOptions" /* 11189 */;
import conjureSettingValues from "conjureSettingValues" /* 11191 */;
import conjureSetupForm from "conjureSetupForm" /* 11193 */;
import ConjureGuildPickerSheetDefault from "ConjureGuildPickerSheet" /* 11280 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8066 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let channels, dependencyMap, map, set;

let closure_14;
let closure_15;
let closure_16;
let obj10;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (StringResult) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const callResult = obj[Symbol.toPrimitive].call(obj, "string");
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function ConjureChannelSettingRow(def) {
  let TableRowTrailingText;
  let disabled;
  let fallback;
  let guildId;
  let hint;
  let isPreview;
  let items5;
  let obj8;
  let projectId;
  let shortLinks;
  let tmp11Result;
  let tmp2Result3;
  let value;
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  let c4;
  let closure_5;
  let found;
  ({ shortLinks, disabled, fallback } = def);
  let tmp3 = dependencyMap;
  let tmp = closure_19();
  let obj = guildId(504);
  const items = [GuildChannelStore];
  const items1 = [guildId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    channels = null;
    if (null != guildId) {
      channels = GuildChannelStore.getChannels(tmp);
    }
    return channels;
  }, items1);
  let obj2 = guildId(504);
  const items2 = [PermissionStore];
  const items3 = [def.channel_filter, guildId];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    let num = 0;
    if (null != guildId) {
      num = 0;
      if ("category" === def.channel_filter) {
        num = PermissionStore.getGuildVersion(tmp);
      }
    }
    return num;
  }, items3);
  const items4 = [value];
  const memo = found.useMemo(() => {
    const obj = useConjureSettingPickerOptions;
    return obj.conjureSettingPickedIds(dependencyMap);
  }, items4);
  let obj3 = guildId(11189);
  const conjureChannelBotAccessWarning = obj3.useConjureChannelBotAccessWarning(projectId, guildId, isPreview, memo, def.channel_access);
  if (null != guildId) {
    if (null != stateFromStores) {
      let channelName;
      const tmp2Result = guildId(7906);
      const result = tmp2Result.conjureSettingChannels(stateFromStores, def.channel_filter);
      c4 = result;
      closure_5 = tmp21;
      found = result.find((id) => id.id === dependencyMap);
      if (found == null) {
        found = null;
      }
      const obj4 = { style: tmp.linkedField, children: items5 };
      const TableRowGroup = tmp2(7114).TableRowGroup;
      const obj5 = {
        label: def.label,
        subLabel: tmp11Result,
        arrow: true,
        disabled,
        trailing: closure_14(TableRowTrailingText, obj8),
        onPress() {
              let obj2;
              let string;
              let tmp4;
              let tmp = ActionSheetActionCreators;
              const showActionSheet = tmp.showActionSheet;
              const obj = {
                header: obj2,
                guild: GuildStore.getGuild(guildId),
                channels,
                selectedChannel: found,
                noChannelOptionLabel: string(closure_5 ? tmp4["6wd6aa"] : tmp4["jtBVV+"]),
                onSelect(id) {
                  let str;
                  const tmp = onChange;
                  if (id != null) {
                    str = id.id;
                  }
                  if (str == null) {
                    str = "";
                  }
                  return tmp(str);
                }
              };
              obj2 = { title: def.label };
              const tmp3 = ChannelPickerActionSheetDefault;
              const intl = intl9.intl;
              string = intl.string;
              tmp4 = _modDef4499;
              const obj3 = { content: gesture(tmp3, obj), key: "ConjureSettingsChannelSheet", stackingBehavior: "stack" };
              showActionSheet(obj3);
            }
      };
      tmp11Result = undefined;
      const TableRow = tmp2(7023).TableRow;
      const tmp10 = View;
      const tmp9 = closure_15;
      if (null != hint) {
        const obj6 = { variant: "body-xs/medium", color: "text-subtle", children: tmp2Result3.conjureLinkedNodes(hint, "body-xs/medium", shortLinks) };
        const Text = tmp2(5926).Text;
        let str = "body-xs/medium";
        tmp2Result3 = guildId(11197);
        tmp11Result = tmp11(Text, obj6);
      }
      TableRowTrailingText = tmp2(7038).TableRowTrailingText;
      if (null != found) {
        const tmp2Result4 = guildId(6023);
        channelName = tmp2Result4.computeChannelName(found, UserStore, RelationshipStore, true);
      } else {
        let intl = tmp2(1114).intl;
        let string = intl.string;
        const tmp14 = def(4499);
        channelName = string(tmp21 ? tmp14.ZrW1En : tmp14.iZIF9m);
      }
      const obj7 = { hasIcons: false, children: closure_14(TableRow, obj5) };
      obj8 = { text: channelName };
      items5 = [closure_14(TableRowGroup, obj7), ];
      let tmp11Result2 = null;
      if (null != conjureChannelBotAccessWarning) {
        const obj9 = { variant: "body-xs/normal", color: "text-feedback-warning", children: conjureChannelBotAccessWarning };
        tmp11Result2 = tmp11(tmp2(5926).Text, obj9);
      }
      items5[1] = tmp11Result2;
      return tmp9(tmp10, obj4);
    }
  }
  return fallback;
}
function ConjurePickerSettingRow(def) {
  let _undefined;
  let closure_6;
  let disabled;
  let fallback;
  let guildId;
  let hint;
  let isPreview;
  let items1;
  let obj6;
  let projectId;
  let shortLinks;
  let tmp18Result;
  let tmp5Result4;
  let value;
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  let c5;
  react = undefined;
  ({ shortLinks, disabled, fallback } = def);
  let tmp2 = def;
  let tmp3 = dependencyMap;
  let tmp = closure_19();
  let tmp4 = def(11189)(guildId, def);
  const items = [value];
  const memo = react.useMemo(() => {
    const obj = useConjureSettingPickerOptions;
    return obj.conjureSettingPickedIds(dependencyMap);
  }, items);
  let tmp5 = guildId;
  let tmp7 = null;
  const useConjureChannelBotAccessWarning = guildId(11189).useConjureChannelBotAccessWarning;
  guildId(11189);
  if ("channel" === def.type) {
    tmp7 = guildId;
  }
  let tmp8 = memo;
  if ("channel" !== def.type) {
    tmp8 = closure_18;
  }
  let channel_access;
  if ("channel" === def.type) {
    channel_access = def.channel_access;
  }
  const conjureChannelBotAccessWarning = useConjureChannelBotAccessWarning(projectId, tmp7, isPreview, tmp8, channel_access);
  let tmp12 = null;
  const useConjureMemberRequests = tmp5(11164).useConjureMemberRequests;
  tmp5(11164);
  if ("user" === def.type) {
    tmp12 = guildId;
  }
  const conjureMemberRequests = useConjureMemberRequests(tmp12, memo);
  if (null != guildId) {
    if (null != tmp4) {
      let formatToPlainStringResult;
      const tmp5Result3 = tmp5(11189);
      const withSavedPicksResult = tmp5Result3.withSavedPicks(tmp4, value, (id) => ({ id, label: id }));
      c5 = withSavedPicksResult;
      react = tmp21;
      if (true === def.multiple) {
        const intl2 = tmp5(1114).intl;
        let obj = { count: memo.length };
        formatToPlainStringResult = intl2.formatToPlainString(tmp2(4499)["LPs/Pv"], obj);
      } else {
        const found = withSavedPicksResult.find((id) => id.id === memo[0]);
        formatToPlainStringResult = undefined;
        if (found != null) {
          formatToPlainStringResult = found.label;
        }
        if (formatToPlainStringResult == null) {
          const intl = tmp5(1114).intl;
          formatToPlainStringResult = intl.string(tmp2(4499).rn7w7I);
        }
      }
      let obj2 = { style: tmp.linkedField, children: items1 };
      const TableRowGroup = tmp5(7114).TableRowGroup;
      const obj3 = {
        label: def.label,
        subLabel: tmp18Result,
        arrow: true,
        disabled,
        trailing: closure_14(tmp5(7038).TableRowTrailingText, obj6),
        onPress() {
              let num;
              let tmp2 = dependencyMap;
              let tmp3 = ActionSheetActionCreators;
              const showActionSheet = tmp3.showActionSheet;
              const obj = {
                guildId,
                type: def.type,
                channelFilter: def.channel_filter,
                title: def.label,
                maxPicks: num,
                selected: _undefined.filter((id) => memo.includes(id.id)),
                onSubmit(arr) {
                  const mapped = arr.map((id) => id.id);
                  let tmp3 = mapped;
                  const tmp2 = onChange;
                  if (!closure_1_6) {
                    let str = mapped[0];
                    if (str == null) {
                      str = "";
                    }
                    tmp3 = str;
                  }
                  tmp2(tmp3);
                }
              };
              num = 1;
              const tmp4 = gesture;
              const tmp5 = ConjureGuildPickerSheetDefault;
              if (closure_6) {
                num = useConjureSettingPickerOptions.MAX_CONJURE_SETTING_PICKS;
              }
              const obj2 = { content: tmp4(tmp5, obj), key: "ConjureSettingsPickerSheet", stackingBehavior: "stack" };
              showActionSheet(obj2);
            }
      };
      tmp18Result = undefined;
      const TableRow = tmp5(7023).TableRow;
      const tmp16 = closure_15;
      const tmp17 = View;
      if (null != hint) {
        const obj4 = { variant: "body-xs/medium", color: "text-subtle", children: tmp5Result4.conjureLinkedNodes(hint, "body-xs/medium", shortLinks) };
        const Text = tmp5(5926).Text;
        let str = "body-xs/medium";
        tmp5Result4 = tmp5(11197);
        tmp18Result = tmp18(Text, obj4);
      }
      const obj5 = { hasIcons: false, children: closure_14(TableRow, obj3) };
      obj6 = { text: formatToPlainStringResult };
      items1 = [closure_14(TableRowGroup, obj5), ];
      let tmp18Result2 = null;
      if (null != conjureChannelBotAccessWarning) {
        const obj7 = { variant: "body-xs/normal", color: "text-feedback-warning", children: conjureChannelBotAccessWarning };
        tmp18Result2 = tmp18(tmp5(5926).Text, obj7);
      }
      items1[1] = tmp18Result2;
      return tmp16(tmp17, obj2);
    }
  }
  return fallback;
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = Fragment);
let closure_18 = [];
let createStyles = createStyles_mod;
let obj = { linkedField: obj2, setupField: obj3, section: obj4, setupForm: obj5, sectionHeader: obj6, secretField: obj7, secretHeader: obj8, secretSaved: obj9, secretInputRow: obj10, secretInput: { flex: 1 } };
obj2 = { gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8 };
obj4 = { gap: nativeDefault.space.PX_16 };
obj5 = { gap: nativeDefault.space.PX_24 };
obj6 = { gap: nativeDefault.space.PX_4 };
obj7 = { gap: nativeDefault.space.PX_8 };
obj8 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_19 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureAppSettingsForm.tsx");

export default function useConjureAppSettingsForm(projectId) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let _undefined5;
  let c13;
  let c14;
  let c24;
  let c25;
  let c26;
  let c27;
  let c28;
  let c29;
  let c30;
  let c31;
  let closure_10;
  let closure_12;
  let closure_16;
  let closure_21;
  let closure_23;
  let closure_5;
  let first1;
  let first2;
  let first3;
  let first4;
  let first5;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items13;
  let items14;
  let items15;
  let note;
  let notifyAgent;
  let obj17;
  let onFocus;
  let secretKeys;
  let tmp64;
  let values;
  projectId = projectId.projectId;
  ({ note, notifyAgent } = projectId);
  const scopeKeys = projectId.scopeKeys;
  if (notifyAgent === undefined) {
    notifyAgent = false;
  }
  let onSaved = projectId.onSaved;
  let flag = projectId.isPreview;
  if (flag === undefined) {
    flag = false;
  }
  const onInputFocusChange = projectId.onInputFocusChange;
  let flag2 = projectId.inlineSaveErrorWhenScoped;
  if (flag2 === undefined) {
    flag2 = true;
  }
  react = undefined;
  values = undefined;
  closure_10 = undefined;
  first1 = undefined;
  closure_12 = undefined;
  c13 = undefined;
  c14 = undefined;
  first2 = undefined;
  closure_16 = undefined;
  first3 = undefined;
  closure_18 = undefined;
  let ref;
  first4 = undefined;
  closure_21 = undefined;
  first5 = undefined;
  closure_23 = undefined;
  c24 = undefined;
  c25 = undefined;
  c26 = undefined;
  c27 = undefined;
  c28 = undefined;
  c29 = undefined;
  c30 = undefined;
  c31 = undefined;
  let items7;
  let result2;
  let memo3;
  let result3;
  let key;
  let someResult2;
  let closure_47;
  function draftErrorOf(found6) {
    let result = null;
    if (shortLinks) {
      const obj = conjureSetupForm;
      result = obj.conjureSettingDraftError(found6, first[found6.key]);
    }
    if (null != result) {
      let formatToPlainStringResult;
      if ("min" === result.kind) {
        const intl3 = intl9.intl;
        const obj2 = { min: result.min };
        formatToPlainStringResult = intl3.formatToPlainString(_modDef4499.kDApFd, obj2);
      } else if ("max" === result.kind) {
        const intl2 = intl9.intl;
        const obj3 = { max: result.max };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4499["5ft/Ii"], obj3);
      } else {
        const intl = intl9.intl;
        formatToPlainStringResult = intl.string(_modDef4499["0A2STI"]);
      }
      return formatToPlainStringResult;
    }
  }
  function hintFor(def) {
    let hosts;
    let hint;
    if (def != null) {
      hint = def.hint;
    }
    let hint1;
    if (null != hint) {
      if ("" !== def.hint) {
        hint1 = def.hint;
      }
    }
    const items = [hint1, , ];
    let requires_rebuild;
    if (def != null) {
      requires_rebuild = def.requires_rebuild;
    }
    let stringResult;
    if (true === requires_rebuild) {
      const intl = projectId(onSaved[19]).intl;
      stringResult = intl.string(notifyAgent(onSaved[20])["4kCM6H"]);
    }
    items[1] = stringResult;
    let type;
    if (def != null) {
      type = def.type;
    }
    let formatToPlainStringResult;
    if ("secret" === type) {
      if (null != def.hosts) {
        if (def.hosts.length > 0) {
          const intl2 = projectId(onSaved[19]).intl;
          const formatToPlainString = intl2.formatToPlainString;
          const obj = { hosts: hosts.join(", ") };
          hosts = def.hosts;
          const Ww9HFO = notifyAgent(onSaved[20]).Ww9HFO;
          formatToPlainStringResult = formatToPlainString(Ww9HFO, obj);
        }
      }
    }
    items[2] = formatToPlainStringResult;
    found = items.filter((item) => null != item);
    let joined;
    if (0 !== found.length) {
      joined = found.join(" ");
    }
    return joined;
  }
  function renderValueSetting(found) {
    let conjureLinkedNodesResult;
    let conjureLinkedNodesResult1;
    let disabled;
    let options;
    let options1;
    let tmp11;
    let tmp23;
    let tmp34;
    let tmp39Result;
    let tmp40Result;
    let tmp46;
    projectId = found;
    let tmp = hintFor(found);
    key = found.key;
    if ("select" === found.type) {
      if (true === found.multiple) {
        let items = first[found.key];
        if (items == null) {
          let tmp61;
          if (stateFromStores != null) {
            tmp61 = stateFromStores.values[found.key];
          }
          items = tmp61;
        }
        const _Array = Array;
        if (!Array.isArray(items)) {
          items = [];
        }
        const obj2 = {
          title: found.label,
          description: conjureLinkedNodesResult,
          hasIcons: false,
          children: options1.map((label) => {
                let obj = {
                  label: label.label,
                  checked: items.includes(label.value),
                  disabled,
                  onPress(arg0) {
                    let value;
                    const tmp2 = label;
                    if (arg0) {
                      items = [];
                      items[HermesBuiltin.arraySpread(items, items, 0)] = label.value;
                      found = items;
                    } else {
                      found = arr.filter((item) => item !== value.value);
                    }
                    closure_23(null);
                    key = tmp2.key;
                    c29((arg0) => {
                      let tmp = null;
                      if (arg0 !== key) {
                        tmp = arg0;
                      }
                      return tmp;
                    });
                    closure_10((arg0) => {
                      const obj = {};
                      const merged = Object.assign(arg0);
                      obj[key] = found;
                      return obj;
                    });
                  }
                };
                const TableCheckboxRow = projectId(onSaved[29]).TableCheckboxRow;
                return c14(TableCheckboxRow, obj, label.value);
              })
        };
        conjureLinkedNodesResult = undefined;
        const TableRowGroup2 = projectId(onSaved[27]).TableRowGroup;
        const tmp63 = _undefined2;
        const tmp64 = projectId;
        const tmp65 = onSaved;
        if (null != tmp) {
          const tmp64Result = tmp64(tmp65[28]);
          conjureLinkedNodesResult = tmp64Result.conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
        }
        options1 = found.options;
        if (options1 == null) {
          options1 = [];
        }
        return tmp63(TableRowGroup2, obj2, key);
      }
    }
    if ("select" === found.type) {
      let tmp50 = first[found.key];
      if (tmp50 == null) {
        let tmp52;
        if (stateFromStores != null) {
          tmp52 = stateFromStores.values[found.key];
        }
        tmp50 = tmp52;
      }
      let tmp56;
      const TableRadioGroup = projectId(onSaved[30]).TableRadioGroup;
      const tmp53 = _undefined2;
      const tmp54 = projectId;
      const tmp55 = onSaved;
      if (typeof tmp50 === "string") {
        tmp56 = tmp50;
      }
      const obj3 = {
        hasIcons: false,
        defaultValue: tmp56,
        onChange(arg0) {
            found = arg0;
            closure_23(null);
            c29((arg0) => {
              let tmp = null;
              if (arg0 !== key) {
                tmp = arg0;
              }
              return tmp;
            });
            closure_10((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[key] = found;
              return obj;
            });
          },
        title: found.label,
        description: conjureLinkedNodesResult1,
        accessibilityLabel: null,
        children: options.map((label) => {
            const obj = { label: label.label, value: label.value };
            return _undefined2(found(onSaved[31]).TableRadioRow, obj, label.value);
          })
      };
      conjureLinkedNodesResult1 = undefined;
      if (null != tmp) {
        const tmp54Result = tmp54(tmp55[28]);
        conjureLinkedNodesResult1 = tmp54Result.conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
      }
      ({ label: obj8.accessibilityLabel, options } = found);
      if (options == null) {
        options = [];
      }
      return tmp53(TableRadioGroup, obj3, key);
    } else {
      let tmp39Result1;
      if ("checkbox" === found.type) {
        const TableRowGroup = projectId(onSaved[27]).TableRowGroup;
        const obj4 = {
          label: found.label,
          subLabel: tmp39Result,
          checked: true === tmp46,
          disabled: first4,
          onPress(arg0) {
                found = arg0;
                closure_23(null);
                c29((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              }
        };
        tmp39Result = undefined;
        let TableCheckboxRow = projectId(onSaved[29]).TableCheckboxRow;
        if (null != tmp) {
          const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: tmp40Result.conjureLinkedNodes(tmp, "body-xs/medium", tmp42) };
          const Text = tmp40(tmp41[39]).Text;
          tmp40Result = projectId(onSaved[28]);
          tmp39Result = tmp39(Text, obj5);
        }
        tmp46 = first[found.key];
        if (tmp46 == null) {
          let tmp47;
          if (stateFromStores != null) {
            tmp47 = stateFromStores.values[found.key];
          }
          tmp46 = tmp47;
        }
        const obj6 = { hasIcons: false, children: _undefined2(TableCheckboxRow, obj4) };
        tmp39Result1 = tmp39(TableRowGroup, obj6, key);
      } else if ("game" === found.type) {
        const obj7 = {
          def: found,
          hint: tmp,
          shortLinks,
          value: tmp34,
          pickingEmpty: true === _undefined4[found.key],
          disabled: first4,
          onChange(arg0) {
                found = arg0;
                closure_23(null);
                c29((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
          onPickingEmptyChange(arg0) {
                return closure_32(found.key, arg0);
              }
        };
        tmp34 = first[found.key];
        const tmp28 = _undefined2;
        const tmp31 = notifyAgent(onSaved[32]);
        if (tmp34 == null) {
          let tmp36;
          if (stateFromStores != null) {
            tmp36 = stateFromStores.values[found.key];
          }
          tmp34 = tmp36;
        }
        tmp39Result1 = tmp28(tmp31, obj7, found.key);
      } else {
        if ("role" !== found.type) {
          if ("user" !== found.type) {
            if ("channel" === found.type) {
              let obj = {
                projectId,
                isPreview: flag,
                guildId,
                def: found,
                hint: tmp,
                shortLinks,
                value: tmp11,
                disabled: first4,
                onChange(arg0) {
                            found = arg0;
                            closure_23(null);
                            c29((arg0) => {
                              let tmp = null;
                              if (arg0 !== key) {
                                tmp = arg0;
                              }
                              return tmp;
                            });
                            closure_10((arg0) => {
                              const obj = {};
                              const merged = Object.assign(arg0);
                              obj[key] = found;
                              return obj;
                            });
                          },
                fallback: renderTextSetting(found, tmp)
              };
              tmp11 = first[found.key];
              const tmp4 = _undefined2;
              const tmp5 = first4;
              if (tmp11 == null) {
                let tmp13;
                if (stateFromStores != null) {
                  tmp13 = stateFromStores.values[found.key];
                }
                tmp11 = tmp13;
              }
              tmp39Result1 = tmp4(tmp5, obj, key);
            } else {
              let tmp2 = renderTextSetting;
              tmp39Result1 = renderTextSetting(found, tmp);
            }
          }
        }
        const obj9 = {
          projectId,
          isPreview: flag,
          guildId,
          def: found,
          hint: tmp,
          shortLinks,
          value: tmp23,
          disabled: first4,
          onChange(arg0) {
                found = arg0;
                closure_23(null);
                c29((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
          fallback: renderTextSetting(found, tmp)
        };
        tmp23 = first[found.key];
        const tmp16 = _undefined2;
        const tmp17 = closure_21;
        if (tmp23 == null) {
          let tmp25;
          if (stateFromStores != null) {
            tmp25 = stateFromStores.values[found.key];
          }
          tmp23 = tmp25;
        }
        tmp39Result1 = tmp16(tmp17, obj9, key);
      }
      return tmp39Result1;
    }
  }
  function renderTextSetting(key, description) {
    let MAX_CONJURE_SETTING_VALUE_CHARS;
    let items;
    let items1;
    let message;
    let obj5;
    let str10;
    let str12;
    let str4;
    let str6;
    let stringResult;
    let stringResult1;
    let stringResult2;
    let tmp60;
    let tmp62;
    let tmp9;
    key = key.key;
    let obj = first[key.key];
    if (obj == null) {
      let tmp;
      if (stateFromStores != null) {
        tmp = stateFromStores.values[key.key];
      }
      obj = tmp;
    }
    if ("text" === key.type) {
      MAX_CONJURE_SETTING_VALUE_CHARS = projectId(onSaved[33]).MAX_CONJURE_SETTING_VALUE_CHARS;
    }
    let fieldKey;
    if (first5 != null) {
      fieldKey = tmp4.fieldKey;
    }
    if (fieldKey === key) {
      message = tmp4.message;
    }
    const tmp6 = closure_39;
    if (tmp6) {
      let tmp78Result;
      const obj2 = {
        accessibilityLabel: obj5.conjureFieldAccessibilityLabel(key.label, true !== key.required),
        accessibilityHint: key.hint,
        required: true === key.required,
        description: stringResult,
        maxLength: MAX_CONJURE_SETTING_VALUE_CHARS,
        onChange(arg0) {
            key = arg0;
            closure_23(null);
            key = key.key;
            c29((arg0) => {
              let tmp = null;
              if (arg0 !== key) {
                tmp = arg0;
              }
              return tmp;
            });
            closure_10((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[key] = found;
              return obj;
            });
          },
        onFocus,
        onBlur,
        disabled: first4
      };
      stringResult = undefined;
      obj5 = projectId(onSaved[34]);
      if (true === key.requires_rebuild) {
        const intl3 = projectId(onSaved[19]).intl;
        stringResult = intl3.string(notifyAgent(onSaved[20])["4kCM6H"]);
      }
      const obj3 = { style: closure_5.setupField, children: items };
      const obj4 = { label: null, help: null, optional: true !== key.required };
      ({ label: obj7.label, hint: obj7.help } = key);
      items = [_undefined2(notifyAgent(onSaved[34]), obj4), ];
      const tmp53 = first2;
      const tmp54 = onBlur;
      if (true === key.multiline) {
        const obj6 = { errorMessage: message, value: str12 };
        const TextArea2 = projectId(onSaved[35]).TextArea;
        const merged = Object.assign(obj2);
        str12 = "";
        const tmp66 = _undefined2;
        if (typeof obj === "string") {
          str12 = obj;
        }
        tmp78Result = tmp66(TextArea2, obj6);
      } else {
        const obj8 = { autoComplete: "off", autoCapitalize: "none", autoCorrect: false, keyboardType: tmp60, errorMessage: tmp62, value: str10 };
        const TextInput2 = projectId(onSaved[36]).TextInput;
        const merged1 = Object.assign(obj2);
        tmp60 = undefined;
        const tmp78 = _undefined2;
        if ("number" === key.type) {
          let str8 = "numbers-and-punctuation";
          if (null != key.min) {
            str8 = "numbers-and-punctuation";
            if (key.min >= 0) {
              let str9;
              if (null == key.step) {
                str9 = "number-pad";
              } else {
                const _Number2 = Number;
                str9 = "decimal-pad";
              }
              str8 = str9;
            }
          }
          tmp60 = str8;
        }
        tmp62 = undefined;
        if (c26) {
          tmp62 = draftErrorOf(key);
        }
        if (tmp62 == null) {
          tmp62 = message;
        }
        const _Array2 = Array;
        if (Array.isArray(obj)) {
          str10 = obj.join(", ");
        } else {
          str10 = "";
          if (null != obj) {
            const _String2 = String;
            str10 = String(obj);
          }
        }
        tmp78Result = tmp78(TextInput2, obj8);
      }
      items[1] = tmp78Result;
      return tmp53(tmp54, obj3, key);
    } else {
      let tmp72Result;
      if (true === key.multiline) {
        const obj9 = {
          label: key.label,
          description,
          maxLength: MAX_CONJURE_SETTING_VALUE_CHARS,
          errorMessage: stringResult1,
          value: str6,
          onChange(arg0) {
                key = arg0;
                closure_23(null);
                key = key.key;
                c29((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
          onFocus,
          onBlur,
          disabled: first4
        };
        stringResult1 = undefined;
        const TextArea = projectId(onSaved[35]).TextArea;
        const tmp27 = _undefined2;
        if (c24) {
          if (items7.includes(key.key)) {
            const intl2 = projectId(onSaved[19]).intl;
            stringResult1 = intl2.string(notifyAgent(onSaved[20])["PW1+MY"]);
          }
        }
        if (stringResult1 == null) {
          stringResult1 = message;
        }
        str6 = "";
        if (typeof obj === "string") {
          str6 = obj;
        }
        tmp72Result = tmp27(TextArea, obj9, key);
      } else {
        const obj11 = {
          label: key.label,
          autoComplete: "off",
          autoCapitalize: "none",
          autoCorrect: false,
          maxLength: MAX_CONJURE_SETTING_VALUE_CHARS,
          keyboardType: tmp9,
          errorMessage: stringResult2,
          value: str4,
          onChange(arg0) {
                key = arg0;
                closure_23(null);
                key = key.key;
                c29((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
          onFocus,
          onBlur,
          disabled: first4
        };
        tmp9 = undefined;
        const obj10 = { style: closure_5.linkedField, children: items1 };
        const TextInput = projectId(onSaved[36]).TextInput;
        const tmp72 = first2;
        const tmp73 = onBlur;
        const tmp75 = _undefined2;
        if ("number" === key.type) {
          let str2 = "numbers-and-punctuation";
          if (null != key.min) {
            str2 = "numbers-and-punctuation";
            if (key.min >= 0) {
              let str3;
              if (null == key.step) {
                str3 = "number-pad";
              } else {
                const _Number = Number;
                str3 = "decimal-pad";
              }
              str2 = str3;
            }
          }
          tmp9 = str2;
        }
        stringResult2 = undefined;
        if (c24) {
          if (items7.includes(key.key)) {
            const intl = projectId(onSaved[19]).intl;
            stringResult2 = intl.string(notifyAgent(onSaved[20])["PW1+MY"]);
          }
        }
        if (stringResult2 == null) {
          stringResult2 = message;
        }
        const _Array = Array;
        if (Array.isArray(obj)) {
          str4 = obj.join(", ");
        } else {
          str4 = "";
          if (null != obj) {
            const _String = String;
            str4 = String(obj);
          }
        }
        items1 = [tmp75(TextInput, obj11), ];
        let tmp22 = null;
        if (null != description) {
          const obj20 = { text: description, variant: "body-xs/normal", color: "text-muted" };
          tmp22 = _undefined2(notifyAgent(onSaved[28]), obj20);
        }
        items1[1] = tmp22;
        tmp72Result = tmp72(tmp73, obj10, key);
      }
      return tmp72Result;
    }
  }
  function renderSecret(value) {
    let TextInput2;
    let hint;
    let hosts;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    let items1;
    let items2;
    let items3;
    let items4;
    let items5;
    let message;
    let obj14;
    let obj16;
    let required;
    let str;
    let str2;
    let str3;
    let str4;
    let stringResult;
    let tmp59;
    const def = value.def;
    let label;
    if (def != null) {
      label = def.label;
    }
    if (label == null) {
      label = value.name;
    }
    let fieldKey;
    let name = value.name;
    if (first5 != null) {
      fieldKey = tmp2.fieldKey;
    }
    if (fieldKey === name) {
      message = tmp2.message;
    }
    const tmp4 = closure_39;
    if (tmp4) {
      let obj2 = {
        label,
        help: hint,
        hosts,
        stored: value.set,
        replacing: true === _undefined[value.name],
        onReplace() {
            let name;
            return c14((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = true;
              return obj;
            });
          },
        required: true === required,
        value: str4,
        errorMessage: message,
        onChange(arg0) {
            const name = arg0;
            closure_1_23(null);
            closure_1_12((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = name;
              return obj;
            });
          },
        onFocus,
        onBlur,
        disabled: first4
      };
      const def2 = value.def;
      hint = undefined;
      const tmp79 = _undefined2;
      const tmp82 = notifyAgent(onSaved[37]);
      if (def2 != null) {
        hint = def2.hint;
      }
      const def3 = value.def;
      hosts = undefined;
      if (def3 != null) {
        hosts = def3.hosts;
      }
      const def4 = value.def;
      required = undefined;
      if (def4 != null) {
        required = def4.required;
      }
      str4 = first1[value.name];
      if (str4 == null) {
        str4 = "";
      }
      return tmp79(tmp82, obj2, value.name);
    } else {
      const tmp6 = hintFor(value.def);
      if (value.set) {
        flag = true;
        if (true !== _undefined[value.name]) {
          let tmp61Result;
          const intl2 = projectId(onSaved[19]).intl;
          const obj3 = { label };
          const accessibilityLabel = intl2.formatToPlainString(notifyAgent(onSaved[20]).aMAdSg, obj3);
          const obj4 = {
            label: intl3.string(notifyAgent(onSaved[20]).RsvBGf),
            disabled: first4,
            action() {
                    let name;
                    return c14((arg0) => {
                      const obj = {};
                      const merged = Object.assign(arg0);
                      obj[name.name] = true;
                      return obj;
                    });
                  }
          };
          intl3 = projectId(onSaved[19]).intl;
          let items = [obj4, ];
          const obj5 = {
            label: intl4.string(notifyAgent(onSaved[20]).hEo6kV),
            variant: "destructive",
            disabled: first4,
            action() {
                    let name;
                    closure_23(null);
                    closure_16((arg0) => {
                      const obj = {};
                      const merged = Object.assign(arg0);
                      obj[name.name] = true;
                      return obj;
                    });
                    let obj = { name: value.name, action: "undo" };
                    closure_18(obj);
                    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
                    const announce = AccessibilityAnnouncer.announce;
                    const intl = intl9.intl;
                    announce(intl.string(_modDef4499.XEVR69), "polite");
                  }
          };
          intl4 = projectId(onSaved[19]).intl;
          items[1] = obj5;
          const obj6 = { style: closure_5.secretField, children: items3 };
          const obj7 = { style: closure_5.secretHeader, children: items1 };
          const obj8 = { variant: "body-sm/medium", color: "text-default", children: label };
          items1 = [_undefined2(projectId(onSaved[39]).Text, obj8), ];
          let tmp43Result = null;
          if (true !== first2[value.name]) {
            const obj9 = { style: closure_5.secretSaved, children: items2 };
            const obj10 = { size: "xs", color: notifyAgent(onSaved[13]).colors.ICON_FEEDBACK_POSITIVE };
            const CircleCheckIcon = tmp32(onSaved[40]).CircleCheckIcon;
            items2 = [_undefined2(CircleCheckIcon, obj10), ];
            const obj11 = { variant: "body-xs/semibold", color: "text-feedback-positive", children: intl5.string(notifyAgent(onSaved[20])["6KzZZY"]) };
            const Text = tmp32(onSaved[39]).Text;
            intl5 = tmp32(onSaved[19]).intl;
            items2[1] = _undefined2(Text, obj11);
            tmp43Result = tmp43(tmp44, obj9);
          }
          items1[1] = tmp43Result;
          items3 = [first2(onBlur, obj7), , , ];
          const obj12 = { style: closure_5.secretInputRow, children: items4 };
          const obj13 = { style: closure_5.secretInput, children: tmp59(TextInput2, obj14) };
          obj14 = { accessibilityLabel: label, secureTextEntry: true, disabled: true, value: str3 };
          str3 = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
          TextInput2 = tmp32(onSaved[36]).TextInput;
          const tmp58 = _undefined2;
          tmp59 = _undefined2;
          if (true === first2[value.name]) {
            str3 = "";
          }
          items4 = [tmp58(onBlur, obj13), ];
          if (true === first2[value.name]) {
            const obj15 = {
              ref(arg0) {
                        ref.current["" + value.name + ":undo"] = arg0;
                      },
              variant: "secondary",
              size: "md",
              text: intl6.string(projectId(onSaved[19]).t.KyUKhT),
              accessibilityLabel: intl7.formatToPlainString(notifyAgent(onSaved[20]).bj3iqT, obj16),
              disabled: first4,
              onPress() {
                        let name;
                        closure_23(null);
                        closure_16((arg0) => {
                          const items = [name.name];
                          return flag(arg0, items.map(first3));
                        });
                        const obj = { name: value.name, action: "menu" };
                        closure_18(obj);
                      }
            };
            const Button = tmp32(tmp62[41]).Button;
            intl6 = tmp32(onSaved[19]).intl;
            intl7 = tmp32(onSaved[19]).intl;
            obj16 = { label };
            tmp61Result = tmp61(Button, obj15);
          } else {
            const obj17 = {
              items,
              enabled: !first4,
              children(ref) {
                        let name;
                        let obj2;
                        ref = ref.ref;
                        const merged = Object.assign(ref, Object.assign({ ref: 0 }));
                        const obj = {
                          ref: obj2.mergeRefs(ref, (arg0) => {
                            ref.current["" + name.name + ":menu"] = arg0;
                          }),
                          variant: "secondary",
                          size: "md",
                          icon: gesture(MoreHorizontalIcon.MoreHorizontalIcon, { size: "sm" }),
                          disabled: first4,
                          accessibilityLabel
                        };
                        const IconButton = IconButton2.IconButton;
                        obj2 = mergeProps;
                        const merged1 = Object.assign(merged);
                        return gesture(IconButton, obj);
                      }
            };
            tmp61Result = tmp61(tmp32(tmp62[42]).ContextMenu, obj17);
          }
          items4[1] = tmp61Result;
          items3[1] = first2(onBlur, obj12);
          let tmp69 = null;
          if (true === first2[value.name]) {
            const obj18 = { variant: "body-xs/normal", color: "text-feedback-critical", children: intl8.string(notifyAgent(onSaved[20]).XEVR69) };
            const Text2 = tmp32(onSaved[39]).Text;
            intl8 = tmp32(onSaved[19]).intl;
            tmp69 = _undefined2(Text2, obj18);
          }
          items3[2] = tmp69;
          let tmp75 = null;
          if (null != tmp6) {
            const obj19 = { text: tmp6, variant: "body-xs/normal", color: "text-muted" };
            tmp75 = _undefined2(notifyAgent(onSaved[28]), obj19);
          }
          items3[3] = tmp75;
          return first2(onBlur, obj6, value.name);
        }
      }
      let obj = { style: closure_5.linkedField, children: items5 };
      const obj20 = {
        label,
        placeholder: str,
        secureTextEntry: true,
        revealable: true,
        autoFocus: true === _undefined[value.name],
        autoComplete: "off",
        autoCapitalize: "none",
        autoCorrect: false,
        value: str2,
        errorMessage: stringResult,
        onChange(arg0) {
            const name = arg0;
            closure_1_23(null);
            closure_1_12((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = name;
              return obj;
            });
          },
        onFocus,
        onBlur,
        disabled: first4
      };
      str = undefined;
      const TextInput = projectId(onSaved[36]).TextInput;
      const tmp11 = _undefined2;
      const tmp12 = projectId;
      const tmp8 = first2;
      const tmp9 = onBlur;
      if (value.set) {
        str = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
      }
      str2 = first1[value.name];
      if (str2 == null) {
        str2 = "";
      }
      const name2 = value.name;
      stringResult = undefined;
      if (c24) {
        if (items7.includes(name2)) {
          let intl = tmp12(onSaved[19]).intl;
          stringResult = intl.string(notifyAgent(onSaved[20])["PW1+MY"]);
        }
      }
      if (stringResult == null) {
        stringResult = message;
      }
      items5 = [tmp11(TextInput, obj20), ];
      let tmp26 = null;
      if (null != tmp6) {
        const obj21 = { text: tmp6, variant: "body-xs/normal", color: "text-muted" };
        tmp26 = _undefined2(notifyAgent(onSaved[28]), obj21);
      }
      items5[1] = tmp26;
      return tmp8(tmp9, obj, value.name);
    }
  }
  let tmp = ref();
  _slicedToArray = tmp;
  let obj = react;
  let items = [onInputFocusChange];
  react = react.useCallback(() => {
    let tmpResult;
    if (onInputFocusChange != null) {
      tmpResult = tmp(true);
    }
    return tmpResult;
  }, items);
  let items1 = [onInputFocusChange];
  const onBlur = react.useCallback(() => {
    let tmpResult;
    if (onInputFocusChange != null) {
      tmpResult = tmp(false);
    }
    return tmpResult;
  }, items1);
  let tmp2 = projectId;
  let tmp3 = onSaved;
  let obj2 = projectId(onSaved[14]);
  let items2 = [c13];
  const stateFromStores = obj2.useStateFromStores(items2, () => ConjureSettingsStore.getSettings(projectId));
  [values, closure_10] = react.useState({});
  [first1, closure_12] = react.useState({});
  let tmp9 = _slicedToArray(react.useState({}), 2);
  [c13, c14] = tmp9;
  [first2, closure_16] = react.useState({});
  [first3, closure_18] = react.useState(null);
  ref = react.useRef({});
  let items3 = [first3];
  const effect = react.useEffect(() => {
    let obj3;
    if (null != first3) {
      const _HermesInternal = HermesInternal;
      let tmp2 = ref.current["" + tmp.name + ":" + tmp.action];
      if (tmp2 == null) {
        tmp2 = null;
      }
      if (null != tmp2) {
        const obj2 = { ref: obj3, delay: 100 };
        obj3 = { current: tmp2 };
        const obj = react_native2;
        const result = obj.setAccessibilityFocus(obj2);
      }
      closure_18(null);
    }
  }, items3);
  [first4, closure_21] = react.useState(false);
  [first5, closure_23] = react.useState(null);
  [c24, c25] = _slicedToArray(react.useState(false), 2);
  const tmp19 = _slicedToArray(react.useState(false), 2);
  [c26, c27] = _slicedToArray(react.useState(false), 2);
  const tmp20 = _slicedToArray(react.useState(false), 2);
  [c28, c29] = _slicedToArray(react.useState(null), 2);
  const tmp21 = _slicedToArray(react.useState(null), 2);
  let tmp22 = _slicedToArray(react.useState({}), 2);
  [c30, c31] = tmp22;
  let closure_32 = react.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const tmp = _undefined5((arg0) => {
      let tmp3 = arg0;
      if (arg0[closure_0] !== closure_1) {
        const obj = {};
        const merged = Object.assign(arg0);
        obj[tmp] = tmp2;
        tmp3 = obj;
      }
      return tmp3;
    });
  }, []);
  let items4 = [stateFromStores];
  const memo = react.useMemo(() => {
    let schema;
    if (stateFromStores != null) {
      schema = stateFromStores.schema;
    }
    if (schema == null) {
      schema = [];
    }
    return schema;
  }, items4);
  let obj3 = projectId(onSaved[16]);
  const guildId = obj3.useConjureSettingsGuildId(projectId, flag);
  let items5 = [memo, stateFromStores];
  const memo1 = react.useMemo(() => {
    let secrets;
    if (stateFromStores != null) {
      secrets = stateFromStores.secrets;
    }
    if (secrets == null) {
      secrets = [];
    }
    return secrets.map((item) => {
      let closure_0 = item;
      const obj = { def: memo.find((key) => key.key === name.name && "secret" === key.type) };
      const merged = Object.assign(item);
      return obj;
    });
  }, items5);
  let found = memo.filter((type) => "secret" !== type.type);
  const items6 = [memo1];
  const memo2 = react.useMemo(() => {
    map = new Map(memo1.map((name) => {
      const items = [name.name, name];
      return items;
    }));
    return map;
  }, items6);
  let obj4 = projectId(onSaved[17]);
  let result = obj4.conjureSettingsRequestNamedKeys(scopeKeys);
  const found1 = result.filter((item) => {
    let closure_0 = item;
    const someResult = found.some((key) => key.key === closure_0) || memo2.has(item);
    return someResult;
  });
  const shortLinks = tmp24;
  let result1 = null;
  if (null != stateFromStores) {
    const tmp2Result = tmp2(tmp3[17]);
    result1 = tmp2Result.conjureSettingsRequestSections(found1, stateFromStores);
  }
  let found2 = found;
  if (found1.length > 0) {
    found2 = found.filter((key) => found1.includes(key.key));
  }
  let entries = Object.entries(first2);
  let someResult = entries.some((item) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = item;
    if (tmp2) {
      const value = memo2.get(tmp);
    }
    return tmp2;
  });
  values = Object.values(first1);
  const someResult1 = values.some((item) => "" !== item.trim());
  if (someResult) {
    const _Object = Object;
    if (0 === Object.keys(values).length) {
      if (!someResult1) {
        items7 = [];
      }
      if (!someResult) {
        let draftErrorOfResult;
        if (!someResult1) {
          let found3 = memo1;
          const conjureMissingRequiredSettings = tmp2(tmp3[18]).conjureMissingRequiredSettings;
          tmp2(tmp3[18]);
          if (found1.length > 0) {
            found3 = memo1.filter((name) => found1.includes(name.name));
          }
          result2 = conjureMissingRequiredSettings(found3.flatMap((def) => {
            let items;
            if (null == def.def) {
              items = [];
            } else {
              items = [{ def: def.def, value: first1[def.name], secretStored: def.set }];
              const obj = { def: def.def, value: first1[def.name], secretStored: def.set };
            }
            return items;
          }));
        }
        const items8 = [first2, memo, memo2, first1, stateFromStores, values];
        memo3 = obj.useMemo(() => {
          let str;
          let tmp6;
          const obj = {};
          const entries = Object.entries(first1);
          const tmp2 = entries[Symbol.iterator]();
          while (tmp2 !== undefined) {
            let tmp5 = _slicedToArray(tmp3, 2);
            [tmp6, str] = tmp5;
            let str2 = str;
            if ("" !== str.trim()) {
              obj[tmp6] = str2.trim();
            }
            continue;
          }
          const keys = Object.keys(first2);
          const iter = keys[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let tmp11 = nextResult;
            let tmp13 = first2[nextResult];
            if (tmp13) {
              let value = memo2.get(tmp11);
              set = undefined;
              if (value != null) {
                set = value.set;
              }
              tmp13 = true === set;
            }
            if (tmp13) {
              obj[tmp11] = null;
            }
            continue;
          }
          const obj2 = {};
          const obj3 = conjureSettingValues;
          const merged = Object.assign(obj3.conjureSettingValuesSubmission(stateFromStores, first));
          const obj4 = conjureSettingValues;
          const merged1 = Object.assign(obj4.conjureSecretsSubmission(memo, obj));
          return obj2;
        }, items8);
        let conjureSetupItemsResult = null;
        if (found1.length > 0) {
          conjureSetupItemsResult = null;
          if (null != stateFromStores) {
            let obj5 = { values, secrets: first1 };
            const tmp2Result8 = tmp2(tmp3[22]);
            conjureSetupItemsResult = tmp2Result8.conjureSetupItems(found1, stateFromStores, obj5);
          }
        }
        let items9 = conjureSetupItemsResult;
        const conjureSetupNeededText = tmp2(tmp3[22]).conjureSetupNeededText;
        tmp2(tmp3[22]);
        if (conjureSetupItemsResult == null) {
          items9 = [];
        }
        const found4 = items9.filter((needed) => needed.needed);
        result3 = conjureSetupNeededText(found4.map((label) => label.label));
        let items16;
        if (result1 != null) {
          items16 = result1.valueKeys;
        }
        if (items16 == null) {
          items16 = [];
        }
        const mapped = items16.map((item) => {
          let closure_0 = item;
          return found.find((key) => key.key === closure_0);
        });
        const found5 = mapped.find((item) => {
          const tmp = null != item && null != draftErrorOf(item);
          return tmp;
        });
        key = null;
        if (null != found5) {
          key = found5.key;
        }
        const found6 = found.find((key) => key.key === c28);
        if (null != found6) {
          draftErrorOfResult = draftErrorOf(found6);
        }
        someResult2 = memo.some((type) => "game" === type.type && true === c30[type.key]);
        const tmp38 = (null != memo3.values || null != memo3.secrets || null != key) && !someResult2;
        closure_47 = tmp38;
        let tmp39 = onInputFocusChange;
        const items10 = [tmp38, key, someResult2, notifyAgent, onSaved, projectId, first4, memo, result3, memo3];
        let message;
        const callback = obj.useCallback(onInputFocusChange(function*(arg0, value) {
          let closure_0;
          let closure_2;
          let intl;
          let obj10;
          let obj5;
          if (c5 === 2) {
            c5 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "JSON", done: null };
            }
          } else {
            let c3;
            try {
              let rebuildRequired;
              let incomplete;
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  projectId = tmp4;
                  rebuildRequired = undefined;
                  incomplete = undefined;
                  const tmp84 = someResult2;
                  if (tmp84) {
                    c5 = 3;
                    return { value: false, done: true };
                  } else if (null != key) {
                    _undefined(true);
                    _undefined4(tmp38);
                    c5 = 3;
                    return { value: false, done: true };
                  } else {
                    const tmp85 = closure_47;
                    if (tmp85) {
                      const tmp39 = first4;
                      if (!tmp39) {
                        closure_21(true);
                        closure_23(null);
                        c3 = 2;
                        c4 = 3;
                        c5 = 1;
                        const obj6 = { value: obj5.submitProjectSettings(projectId, memo3), done: false };
                        obj5 = projectId(onSaved[23]);
                        return obj6;
                      }
                    }
                    c5 = 3;
                    return { value: true, done: true };
                  }
                }
              } else if (1 === c4) {
                c3 = 0;
                closure_129_21(false);
                throw onSaved;
              } else if (2 === c4) {
                const obj4 = projectId(onSaved[26]);
                closure_129_23(obj4.parseConjureSettingsSaveError(onSaved, closure_129_33));
                c3 = 0;
                closure_129_21(false);
                c5 = 3;
                return { value: false, done: true };
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                closure_129_21(false);
                c5 = 3;
                const obj7 = { value, done: true };
                return obj7;
              } else {
                rebuildRequired = value.rebuildRequired;
                incomplete = "" !== closure_129_43;
                const obj8 = { rebuildRequired, notifyAgent: closure_129_1, incomplete };
                const obj9 = projectId(onSaved[24]);
                const result = obj9.settleProjectSettingsSave(closure_129_0, obj8);
                closure_129_10({});
                closure_129_12({});
                closure_129_14({});
                closure_129_16({});
                closure_129_25(false);
                closure_129_27(false);
                if (incomplete) {
                  const obj = { text: intl.formatToPlainString(incomplete(onSaved[20])["xfz7+k"], obj10), variant: "success" };
                  const showToast = projectId(onSaved[25]).showToast;
                  const tmp7 = projectId(onSaved[25]);
                  intl = projectId(onSaved[19]).intl;
                  obj10 = { items: closure_129_43 };
                  showToast(obj);
                } else if (closure_129_2 != null) {
                  closure_129_2();
                }
                c3 = 0;
                closure_129_21(false);
                c5 = 3;
                return { value: true, done: true };
              }
            } catch (tmp52) {
              onSaved = tmp52;
              if (0 === c3) {
                c5 = 3;
                throw tmp52;
              } else if (1 === tmp54) {
                c4 = 1;
              } else {
                c4 = 2;
              }
            }
          }
        }), items10);
        if (first5 != null) {
          message = first5.message;
        }
        if (message == null) {
          message = null;
        }
        let tmp42 = null;
        if (null != message) {
          if (found1.length <= 0) {
            const tmp43 = c14;
            let obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: message };
            tmp42 = c14(tmp2(tmp3[39]).Text, obj6);
          } else {
            tmp42 = null;
          }
        }
        const tmp44 = first2;
        let obj7 = { style: tmp24 ? tmp.setupForm : tmp.section, children: null };
        let tmp46 = null;
        if (null != note) {
          let str = "";
          tmp46 = null;
          if ("" !== note) {
            let tmp47 = c14;
            let obj8 = { text: note, variant: "body-sm/normal", color: "text-default", shortLinks: tmp24 };
            tmp46 = c14(notifyAgent(tmp3[28]), obj8);
          }
        }
        const items11 = [tmp46, , , ];
        let tmp49 = null;
        if (null != stateFromStores) {
          tmp49 = null;
          if (0 === found.length) {
            tmp49 = null;
            if (0 === memo1.length) {
              let tmp50 = c14;
              let obj9 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(notifyAgent(tmp3[20]).lJJayk) };
              let Text = tmp2(tmp3[39]).Text;
              intl = tmp2(tmp3[19]).intl;
              tmp49 = c14(Text, obj9);
            }
          }
        }
        items11[1] = tmp49;
        if (found1.length > 0) {
          let tmp44Result4;
          let result4;
          if (null != result1) {
            function renderScoped(item) {
              let closure_0 = item;
              const value = memo2.get(item);
              if (null != value) {
                return renderSecret(value);
              } else {
                found = found.find((key) => key.key === closure_0);
                let tmp4 = null;
                if (null != found) {
                  tmp4 = renderValueSetting(found);
                }
                return tmp4;
              }
            }
            let tmp54 = null;
            let tmp53 = closure_16;
            if (result1.secretKeys.length > 0) {
              let tmp55 = c14;
              let tmp56 = notifyAgent;
              let obj10 = { title: intl2.string(notifyAgent(tmp3[20])["xEfQj/"]), children: secretKeys.map(renderScoped) };
              const tmp57 = notifyAgent(tmp3[46]);
              intl2 = tmp2(tmp3[19]).intl;
              secretKeys = result1.secretKeys;
              tmp54 = c14(tmp57, obj10);
            }
            const items12 = [tmp54, ];
            let tmp44Result3 = null;
            if (result1.valueKeys.length > 0) {
              let obj11 = { style: tmp.section, children: items14 };
              let tmp44Result = null;
              if (result1.sectioned) {
                let obj12 = { style: tmp.sectionHeader, children: items13 };
                let tmp60 = c14;
                let obj13 = { variant: "heading-sm/semibold", children: intl3.string(notifyAgent(tmp3[20])["I+6HlE"]) };
                const Heading = tmp2(tmp3[39]).Heading;
                intl3 = tmp2(tmp3[19]).intl;
                let tmp61 = notifyAgent;
                items13 = [c14(Heading, obj13), ];
                let obj14 = { variant: "body-xs/normal", color: "text-muted", children: intl4.string(notifyAgent(tmp3[20]).ZyFI3A) };
                let Text2 = tmp2(tmp3[39]).Text;
                intl4 = tmp2(tmp3[19]).intl;
                items13[1] = c14(Text2, obj14);
                tmp44Result = tmp44(tmp45, obj12);
              }
              items14 = [tmp44Result, ];
              const valueKeys2 = result1.valueKeys;
              items14[1] = valueKeys2.map(renderScoped);
              tmp44Result3 = tmp44(tmp45, obj11);
            }
            let obj15 = { children: items12 };
            items12[1] = tmp44Result3;
            tmp44Result4 = tmp44(tmp53, obj15);
          }
          let obj16 = { fields: tmp44(tmp45, obj7), secretFields: tmp44(tmp45, obj17), loaded: null != stateFromStores, valueCount: found.length, secretCount: memo1.length, isScoped: tmp24, progress: tmp64, status: null, statusIsError: null, canSave: null, saving: null, saveError: null, submit: null, validate: null };
          items11[2] = tmp44Result4;
          items11[3] = tmp42;
          obj7.children = items11;
          obj17 = { style: tmp.section, children: items15 };
          let tmp62 = c14;
          let obj18 = { variant: "body-xs/normal", color: "text-muted", children: intl5.string(notifyAgent(tmp3[20]).jgDBJZ) };
          const Text3 = tmp2(tmp3[39]).Text;
          intl5 = tmp2(tmp3[19]).intl;
          let tmp63 = notifyAgent;
          items15 = [c14(Text3, obj18), memo1.map(renderSecret), tmp42];
          tmp64 = null;
          if (null != conjureSetupItemsResult) {
            let obj19 = { filled: conjureSetupItemsResult.filter((filled) => filled.filled).length, total: conjureSetupItemsResult.length };
            tmp64 = obj19;
          }
          if (null != found6) {
            if (null != draftErrorOfResult) {
              const tmp2Result10 = tmp2(tmp3[22]);
              result4 = tmp2Result10.conjureSetupFieldErrorText(found6.label, draftErrorOfResult);
            }
            obj16.status = result4;
            obj16.statusIsError = null != draftErrorOfResult;
            obj16.canSave = tmp38;
            obj16.saving = first4;
            obj16.saveError = message;
            obj16.submit = callback;
            obj16.validate = function validate() {
              let tmp2;
              if (0 !== items7.length) {
                let str;
                _undefined3(true);
                const tmp5 = shortLinks;
                if (tmp5) {
                  str = "fields";
                } else {
                  str = "secretFields";
                }
                tmp2 = str;
              } else {
                tmp2 = null;
              }
              return tmp2;
            };
            return obj16;
          }
          result4 = null;
          if (null != conjureSetupItemsResult) {
            const tmp2Result11 = tmp2(tmp3[22]);
            result4 = tmp2Result11.conjureSetupStatusText(conjureSetupItemsResult);
          }
        }
        tmp44Result4 = found.map(renderValueSetting);
      }
      result2 = [];
    }
  }
  const tmp2Result12 = tmp2(tmp3[18]);
  items7 = tmp2Result12.conjureMissingRequiredSettings(found2.map((def) => {
    let tmp;
    const obj = { def, value: tmp };
    tmp = first[def.key];
    if (tmp == null) {
      let tmp2;
      if (stateFromStores != null) {
        tmp2 = stateFromStores.values[def.key];
      }
      tmp = tmp2;
    }
    return obj;
  }));
};
