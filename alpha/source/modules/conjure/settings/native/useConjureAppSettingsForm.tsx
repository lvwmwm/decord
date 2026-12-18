// Module ID: 19415
// Function ID: 19416
// Name: useConjureAppSettingsForm
// Dependencies: [5, 32, 19, 17, 5258, 5191, 5259, 5269, 1391, 7978, 21, 5327, 575, 504, 19416, 19417, 19418, 1114, 4462, 15361, 19419, 15360, 19420, 6047, 7043, 19421, 6951, 7041, 7044, 19424, 19428, 7550, 7065, 19429, 5855, 5869, 19430, 7832, 6952, 6967, 5952, 5764, 10960, 19404, 19431, 2]
// Exports: default

// Module 19415 (useConjureAppSettingsForm)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5764 */;
import ChannelPickerActionSheetDefault from "ChannelPickerActionSheet" /* 10960 */;
import conjureSettingValues from "conjureSettingValues" /* 15361 */;
import useConjureSettingPickerOptions from "useConjureSettingPickerOptions" /* 19416 */;
import conjureSetupForm from "conjureSetupForm" /* 19419 */;
import ConjureGuildPickerSheetDefault from "ConjureGuildPickerSheet" /* 19431 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GuildChannelStore from "GuildChannelStore" /* 5258 */;
import GuildStore from "GuildStore" /* 5191 */;
import PermissionStore from "PermissionStore" /* 5259 */;
import RelationshipStore from "RelationshipStore" /* 5269 */;
import UserStore from "UserStore" /* 1391 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7978 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let c5, channels, dependencyMap, map;

let closure_14;
let closure_15;
let map1;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
function ConjureChannelSettingRow(def) {
  let TableRowTrailingText;
  let closure_5;
  let disabled;
  let fallback;
  let guildId;
  let hint;
  let intl2;
  let isPreview;
  let items5;
  let obj7;
  let projectId;
  let shortLinks;
  let tmp12Result;
  let tmp2Result3;
  let value;
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  let c4;
  react = undefined;
  let found;
  ({ shortLinks, disabled, fallback } = def);
  let tmp3 = dependencyMap;
  let tmp = closure_17();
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
  const memo = react.useMemo(() => {
    const obj = useConjureSettingPickerOptions;
    return obj.conjureSettingPickedIds(dependencyMap);
  }, items4);
  guildId(19416);
  if (null != guildId) {
    if (null != stateFromStores) {
      let channelName;
      const tmp2Result = guildId(7832);
      const result = tmp2Result.conjureSettingChannels(stateFromStores, def.channel_filter);
      c4 = result;
      react = tmp23;
      found = result.find((id) => id.id === dependencyMap);
      if (found == null) {
        found = null;
      }
      let obj3 = { style: tmp.linkedField, children: items5 };
      const TableRowGroup = tmp2(7043).TableRowGroup;
      const obj4 = {
        label: def.label,
        subLabel: tmp12Result,
        arrow: true,
        disabled,
        trailing: closure_13(TableRowTrailingText, obj7),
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
              const intl = intl7.intl;
              string = intl.string;
              tmp4 = _modDef4462;
              const obj3 = { content: map1(tmp3, obj), key: "ConjureSettingsChannelSheet", stackingBehavior: "stack" };
              showActionSheet(obj3);
            }
      };
      tmp12Result = undefined;
      const TableRow = tmp2(6952).TableRow;
      const tmp10 = closure_14;
      const tmp11 = found;
      if (null != hint) {
        const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: tmp2Result3.conjureLinkedNodes(hint, "body-xs/medium", shortLinks) };
        const Text = tmp2(5855).Text;
        let str = "body-xs/medium";
        tmp2Result3 = guildId(19421);
        tmp12Result = tmp12(Text, obj5);
      }
      TableRowTrailingText = tmp2(6967).TableRowTrailingText;
      if (null != found) {
        const tmp2Result4 = guildId(5952);
        channelName = tmp2Result4.computeChannelName(found, UserStore, RelationshipStore, true);
      } else {
        let intl = tmp2(1114).intl;
        let string = intl.string;
        const tmp15 = def(4462);
        channelName = string(tmp23 ? tmp15.ZrW1En : tmp15.iZIF9m);
      }
      const obj6 = { hasIcons: false, children: closure_13(TableRow, obj4) };
      obj7 = { text: channelName };
      items5 = [closure_13(TableRowGroup, obj6), ];
      let tmp12Result2 = null;
      if (tmp8) {
        const obj8 = { variant: "body-xs/normal", color: "text-feedback-warning", children: intl2.string(def(4462).BudgU2) };
        const Text2 = tmp2(5855).Text;
        intl2 = tmp2(1114).intl;
        tmp12Result2 = tmp12(Text2, obj8);
      }
      items5[1] = tmp12Result2;
      return tmp10(tmp11, obj3);
    }
  }
  return fallback;
}
function ConjurePickerSettingRow(def) {
  let _undefined;
  let disabled;
  let fallback;
  let guildId;
  let hint;
  let intl3;
  let isPreview;
  let items1;
  let obj6;
  let projectId;
  let shortLinks;
  let tmp17Result;
  let tmp5Result4;
  let value;
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  react = undefined;
  let closure_6;
  ({ shortLinks, disabled, fallback } = def);
  let tmp2 = def;
  let tmp3 = dependencyMap;
  let tmp = closure_17();
  let tmp4 = def(19416)(guildId, def);
  const items = [value];
  const memo = react.useMemo(() => {
    const obj = useConjureSettingPickerOptions;
    return obj.conjureSettingPickedIds(dependencyMap);
  }, items);
  let tmp5 = guildId;
  let tmp7 = null;
  const useConjureChannelBotAccessWarning = guildId(19416).useConjureChannelBotAccessWarning;
  guildId(19416);
  if ("channel" === def.type) {
    tmp7 = guildId;
  }
  let tmp8 = memo;
  if ("channel" !== def.type) {
    tmp8 = closure_16;
  }
  const conjureChannelBotAccessWarning = useConjureChannelBotAccessWarning(projectId, tmp7, isPreview, tmp8);
  let tmp11 = null;
  const useConjureMemberRequests = tmp5(19404).useConjureMemberRequests;
  tmp5(19404);
  if ("user" === def.type) {
    tmp11 = guildId;
  }
  const conjureMemberRequests = useConjureMemberRequests(tmp11, memo);
  if (null != guildId) {
    if (null != tmp4) {
      let formatToPlainStringResult;
      const tmp5Result3 = tmp5(19416);
      const withSavedPicksResult = tmp5Result3.withSavedPicks(tmp4, value, (id) => ({ id, label: id }));
      react = withSavedPicksResult;
      closure_6 = tmp20;
      if (true === def.multiple) {
        const intl2 = tmp5(1114).intl;
        let obj = { count: memo.length };
        formatToPlainStringResult = intl2.formatToPlainString(tmp2(4462)["LPs/Pv"], obj);
      } else {
        const found = withSavedPicksResult.find((id) => id.id === memo[0]);
        formatToPlainStringResult = undefined;
        if (found != null) {
          formatToPlainStringResult = found.label;
        }
        if (formatToPlainStringResult == null) {
          const intl = tmp5(1114).intl;
          formatToPlainStringResult = intl.string(tmp2(4462).rn7w7I);
        }
      }
      let obj2 = { style: tmp.linkedField, children: items1 };
      const TableRowGroup = tmp5(7043).TableRowGroup;
      const obj3 = {
        label: def.label,
        subLabel: tmp17Result,
        arrow: true,
        disabled,
        trailing: closure_13(tmp5(6967).TableRowTrailingText, obj6),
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
              const tmp4 = map1;
              const tmp5 = ConjureGuildPickerSheetDefault;
              if (closure_6) {
                num = useConjureSettingPickerOptions.MAX_CONJURE_SETTING_PICKS;
              }
              const obj2 = { content: tmp4(tmp5, obj), key: "ConjureSettingsPickerSheet", stackingBehavior: "stack" };
              showActionSheet(obj2);
            }
      };
      tmp17Result = undefined;
      const TableRow = tmp5(6952).TableRow;
      const tmp15 = closure_14;
      const tmp16 = closure_6;
      if (null != hint) {
        const obj4 = { variant: "body-xs/medium", color: "text-subtle", children: tmp5Result4.conjureLinkedNodes(hint, "body-xs/medium", shortLinks) };
        const Text = tmp5(5855).Text;
        let str = "body-xs/medium";
        tmp5Result4 = tmp5(19421);
        tmp17Result = tmp17(Text, obj4);
      }
      const obj5 = { hasIcons: false, children: closure_13(TableRow, obj3) };
      obj6 = { text: formatToPlainStringResult };
      items1 = [closure_13(TableRowGroup, obj5), ];
      let tmp17Result2 = null;
      if (conjureChannelBotAccessWarning) {
        const obj7 = { variant: "body-xs/normal", color: "text-feedback-warning", children: intl3.string(tmp2(4462).BudgU2) };
        const Text2 = tmp5(5855).Text;
        intl3 = tmp5(1114).intl;
        tmp17Result2 = tmp17(Text2, obj7);
      }
      items1[1] = tmp17Result2;
      return tmp15(tmp16, obj2);
    }
  }
  return fallback;
}
let react = react_mod;
const View = react_native.View;
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = Fragment);
let closure_16 = [];
let createStyles = createStyles_mod;
let obj = { linkedField: obj2, setupField: obj3, section: obj4, setupForm: obj5, sectionHeader: obj6, secretRow: obj7, secretRowInfo: obj8 };
obj2 = { gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8 };
obj4 = { gap: nativeDefault.space.PX_16 };
obj5 = { gap: nativeDefault.space.PX_24 };
obj6 = { gap: nativeDefault.space.PX_4 };
obj7 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj8 = { flex: 1, gap: nativeDefault.space.PX_4 };
let closure_17 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureAppSettingsForm.tsx");

export default function useConjureAppSettingsForm(projectId) {
  let _undefined;
  let _undefined2;
  let _undefined22;
  let _undefined3;
  let _undefined4;
  let _undefined42;
  let c13;
  let c14;
  let c17;
  let c18;
  let c19;
  let c20;
  let c21;
  let c22;
  let c23;
  let c24;
  let c25;
  let closure_5;
  let draftErrorOfResult;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items10;
  let items11;
  let items12;
  let note;
  let notifyAgent;
  let obj17;
  let secretKeys;
  let tmp13;
  let tmp56;
  const f120129 = (filled) => filled.filled;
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
  let closure_12;
  c13 = undefined;
  c14 = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  c22 = undefined;
  c23 = undefined;
  c24 = undefined;
  c25 = undefined;
  let closure_33;
  let closure_34;
  let memo2;
  let result2;
  let key;
  let c39;
  let closure_40;
  function draftErrorOf(found6) {
    let result = null;
    if (shortLinks) {
      const obj = conjureSetupForm;
      result = obj.conjureSettingDraftError(found6, first[found6.key]);
    }
    if (null != result) {
      let formatToPlainStringResult;
      if ("min" === result.kind) {
        const intl3 = intl7.intl;
        const obj2 = { min: result.min };
        formatToPlainStringResult = intl3.formatToPlainString(_modDef4462.kDApFd, obj2);
      } else if ("max" === result.kind) {
        const intl2 = intl7.intl;
        const obj3 = { max: result.max };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4462["5ft/Ii"], obj3);
      } else {
        const intl = intl7.intl;
        formatToPlainStringResult = intl.string(_modDef4462["0A2STI"]);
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
      const intl = projectId(onSaved[17]).intl;
      stringResult = intl.string(notifyAgent(onSaved[18])["4kCM6H"]);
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
          const intl2 = projectId(onSaved[17]).intl;
          const formatToPlainString = intl2.formatToPlainString;
          const obj = { hosts: hosts.join(", ") };
          hosts = def.hosts;
          const Ww9HFO = notifyAgent(onSaved[18]).Ww9HFO;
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
                    c17(false);
                    key = tmp2.key;
                    c23((arg0) => {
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
                const TableCheckboxRow = projectId(onSaved[26]).TableCheckboxRow;
                return c13(TableCheckboxRow, obj, label.value);
              })
        };
        conjureLinkedNodesResult = undefined;
        const TableRowGroup2 = projectId(onSaved[24]).TableRowGroup;
        const tmp63 = c13;
        const tmp64 = projectId;
        const tmp65 = onSaved;
        if (null != tmp) {
          const tmp64Result = tmp64(tmp65[25]);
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
      const TableRadioGroup = projectId(onSaved[27]).TableRadioGroup;
      const tmp53 = c13;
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
            c17(false);
            c23((arg0) => {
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
            return _undefined(found(onSaved[28]).TableRadioRow, obj, label.value);
          })
      };
      conjureLinkedNodesResult1 = undefined;
      if (null != tmp) {
        const tmp54Result = tmp54(tmp55[25]);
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
        const TableRowGroup = projectId(onSaved[24]).TableRowGroup;
        const obj4 = {
          label: found.label,
          subLabel: tmp39Result,
          checked: true === tmp46,
          disabled: first2,
          onPress(arg0) {
                found = arg0;
                c17(false);
                c23((arg0) => {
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
        let TableCheckboxRow = projectId(onSaved[26]).TableCheckboxRow;
        if (null != tmp) {
          const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: tmp40Result.conjureLinkedNodes(tmp, "body-xs/medium", tmp42) };
          const Text = tmp40(tmp41[34]).Text;
          tmp40Result = projectId(onSaved[25]);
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
        const obj6 = { hasIcons: false, children: c13(TableCheckboxRow, obj4) };
        tmp39Result1 = tmp39(TableRowGroup, obj6, key);
      } else if ("game" === found.type) {
        const obj7 = {
          def: found,
          hint: tmp,
          shortLinks,
          value: tmp34,
          pickingEmpty: true === _undefined3[found.key],
          disabled: first2,
          onChange(arg0) {
                found = arg0;
                c17(false);
                c23((arg0) => {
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
                return closure_26(found.key, arg0);
              }
        };
        tmp34 = first[found.key];
        const tmp28 = c13;
        const tmp31 = notifyAgent(onSaved[29]);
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
                disabled: first2,
                onChange(arg0) {
                            found = arg0;
                            c17(false);
                            c23((arg0) => {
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
              const tmp4 = c13;
              const tmp5 = c18;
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
          disabled: first2,
          onChange(arg0) {
                found = arg0;
                c17(false);
                c23((arg0) => {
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
        const tmp16 = c13;
        const tmp17 = c19;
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
    let items;
    let items1;
    let obj5;
    let str10;
    let str12;
    let str4;
    let str6;
    let stringResult;
    let stringResult1;
    let stringResult2;
    let tmp5;
    let tmp56;
    let tmp58;
    key = key.key;
    let obj = first[key.key];
    if (obj == null) {
      let tmp;
      if (stateFromStores != null) {
        tmp = stateFromStores.values[key.key];
      }
      obj = tmp;
    }
    const tmp2 = closure_32;
    if (tmp2) {
      let tmp74Result;
      const obj2 = {
        accessibilityLabel: obj5.conjureFieldAccessibilityLabel(key.label, true !== key.required),
        accessibilityHint: key.hint,
        required: true === key.required,
        description: stringResult,
        onChange(arg0) {
            key = arg0;
            c17(false);
            key = key.key;
            c23((arg0) => {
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
        disabled: first2
      };
      stringResult = undefined;
      obj5 = projectId(onSaved[30]);
      if (true === key.requires_rebuild) {
        const intl3 = projectId(onSaved[17]).intl;
        stringResult = intl3.string(notifyAgent(onSaved[18])["4kCM6H"]);
      }
      const obj3 = { style: closure_5.setupField, children: items };
      const obj4 = { label: null, help: null, optional: true !== key.required };
      ({ label: obj7.label, hint: obj7.help } = key);
      items = [c13(notifyAgent(onSaved[30]), obj4), ];
      const tmp49 = c14;
      const tmp50 = onFocus;
      if (true === key.multiline) {
        const obj6 = { value: str12 };
        const TextArea2 = projectId(onSaved[31]).TextArea;
        const merged = Object.assign(obj2);
        str12 = "";
        const tmp62 = c13;
        if (typeof obj === "string") {
          str12 = obj;
        }
        tmp74Result = tmp62(TextArea2, obj6);
      } else {
        const obj8 = { autoComplete: "off", autoCapitalize: "none", autoCorrect: false, keyboardType: tmp56, errorMessage: tmp58, value: str10 };
        const TextInput2 = projectId(onSaved[32]).TextInput;
        const merged1 = Object.assign(obj2);
        tmp56 = undefined;
        const tmp74 = c13;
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
          tmp56 = str8;
        }
        tmp58 = undefined;
        if (c20) {
          tmp58 = draftErrorOf(key);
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
        tmp74Result = tmp74(TextInput2, obj8);
      }
      items[1] = tmp74Result;
      return tmp49(tmp50, obj3, key);
    } else {
      let tmp68Result;
      if (true === key.multiline) {
        const obj9 = {
          label: key.label,
          description,
          errorMessage: stringResult1,
          value: str6,
          onChange(arg0) {
                key = arg0;
                c17(false);
                key = key.key;
                c23((arg0) => {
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
          disabled: first2
        };
        stringResult1 = undefined;
        const TextArea = projectId(onSaved[31]).TextArea;
        const tmp23 = c13;
        if (c18) {
          if (closure_33.includes(key.key)) {
            const intl2 = projectId(onSaved[17]).intl;
            stringResult1 = intl2.string(notifyAgent(onSaved[18])["PW1+MY"]);
          }
        }
        str6 = "";
        if (typeof obj === "string") {
          str6 = obj;
        }
        tmp68Result = tmp23(TextArea, obj9, key);
      } else {
        const obj11 = {
          label: key.label,
          autoComplete: "off",
          autoCapitalize: "none",
          autoCorrect: false,
          keyboardType: tmp5,
          errorMessage: stringResult2,
          value: str4,
          onChange(arg0) {
                key = arg0;
                c17(false);
                key = key.key;
                c23((arg0) => {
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
          disabled: first2
        };
        tmp5 = undefined;
        const obj10 = { style: closure_5.linkedField, children: items1 };
        const TextInput = projectId(onSaved[32]).TextInput;
        const tmp68 = c14;
        const tmp69 = onFocus;
        const tmp71 = c13;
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
          tmp5 = str2;
        }
        stringResult2 = undefined;
        if (c18) {
          if (closure_33.includes(key.key)) {
            const intl = projectId(onSaved[17]).intl;
            stringResult2 = intl.string(notifyAgent(onSaved[18])["PW1+MY"]);
          }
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
        items1 = [tmp71(TextInput, obj11), ];
        let tmp18 = null;
        if (null != description) {
          const obj20 = { text: description, variant: "body-xs/normal", color: "text-muted" };
          tmp18 = c13(notifyAgent(onSaved[25]), obj20);
        }
        items1[1] = tmp18;
        tmp68Result = tmp68(tmp69, obj10, key);
      }
      return tmp68Result;
    }
  }
  function renderSecret(value) {
    let hint;
    let hosts;
    let intl2;
    let intl3;
    let items;
    let items1;
    let items2;
    let obj8;
    let required;
    let str;
    let str2;
    let str3;
    let stringResult;
    let closure_0 = value;
    const def = value.def;
    let label;
    if (def != null) {
      label = def.label;
    }
    if (label == null) {
      label = value.name;
    }
    const tmp2 = closure_32;
    if (tmp2) {
      const def2 = value.def;
      const obj2 = {
        label,
        help: hint,
        hosts,
        stored: value.set,
        replacing: true === c13[value.name],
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
        value: str3,
        onChange(arg0) {
            const name = arg0;
            _undefined2(false);
            closure_1_12((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = name;
              return obj;
            });
          },
        onFocus,
        onBlur,
        disabled: first2
      };
      hint = undefined;
      const tmp49 = c13;
      const tmp52 = notifyAgent(onSaved[33]);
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
      str3 = first1[value.name];
      if (str3 == null) {
        str3 = "";
      }
      return tmp49(tmp52, obj2, value.name);
    } else {
      const tmp4 = hintFor(value.def);
      if (value.set) {
        let tmp6Result;
        if (true !== c13[value.name]) {
          const obj3 = { style: closure_5.secretRow, children: items1 };
          const obj4 = { style: closure_5.secretRowInfo, children: items };
          const obj5 = { variant: "body-sm/medium", color: "text-default", children: label };
          items = [c13(projectId(onSaved[34]).Text, obj5), c13(projectId(onSaved[34]).Text, { variant: "body-sm/normal", color: "text-muted", children: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), ];
          let tmp36 = null;
          if (null != tmp4) {
            const obj6 = { text: tmp4, variant: "body-xs/normal", color: "text-muted" };
            tmp36 = c13(notifyAgent(onSaved[25]), obj6);
          }
          items[2] = tmp36;
          items1 = [_undefined(onFocus, obj4), ];
          const obj7 = {
            variant: "secondary",
            size: "sm",
            text: intl2.string(notifyAgent(onSaved[18]).RsvBGf),
            accessibilityLabel: intl3.formatToPlainString(notifyAgent(onSaved[18]).WjoM7z, obj8),
            disabled: first2,
            onPress() {
                    let name;
                    return c14((arg0) => {
                      const obj = {};
                      const merged = Object.assign(arg0);
                      obj[name.name] = true;
                      return obj;
                    });
                  }
          };
          const Button = tmp32(onSaved[35]).Button;
          intl2 = tmp32(onSaved[17]).intl;
          intl3 = tmp32(onSaved[17]).intl;
          obj8 = { label };
          items1[1] = c13(Button, obj7);
          tmp6Result = tmp28(tmp29, obj3, value.name);
        }
        return tmp6Result;
      }
      let obj = { style: closure_5.linkedField, children: items2 };
      const obj9 = {
        label,
        placeholder: str,
        secureTextEntry: true,
        autoComplete: "off",
        autoCapitalize: "none",
        autoCorrect: false,
        value: str2,
        errorMessage: stringResult,
        onChange(arg0) {
            const name = arg0;
            _undefined2(false);
            closure_1_12((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = name;
              return obj;
            });
          },
        onFocus,
        onBlur,
        disabled: first2
      };
      str = undefined;
      const TextInput = projectId(onSaved[32]).TextInput;
      const tmp10 = projectId;
      const tmp6 = _undefined;
      const tmp7 = onFocus;
      const tmp9 = c13;
      if (value.set) {
        str = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
      }
      str2 = first1[value.name];
      if (str2 == null) {
        str2 = "";
      }
      let name = value.name;
      stringResult = undefined;
      if (c18) {
        if (closure_33.includes(name)) {
          const intl = tmp10(onSaved[17]).intl;
          stringResult = intl.string(notifyAgent(onSaved[18])["PW1+MY"]);
        }
      }
      items2 = [tmp9(TextInput, obj9), ];
      let tmp23 = null;
      if (null != tmp4) {
        const obj10 = { text: tmp4, variant: "body-xs/normal", color: "text-muted" };
        tmp23 = c13(notifyAgent(onSaved[25]), obj10);
      }
      items2[1] = tmp23;
      tmp6Result = tmp6(tmp7, obj, value.name);
    }
  }
  let tmp = c17();
  react = tmp;
  let obj = react;
  let items = [onInputFocusChange];
  const onFocus = react.useCallback(() => {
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
  let obj2 = projectId(onSaved[13]);
  let items2 = [closure_12];
  const stateFromStores = obj2.useStateFromStores(items2, () => ConjureSettingsStore.getSettings(projectId));
  let tmp5 = onInputFocusChange(react.useState({}), 2);
  const values = tmp5[0];
  let closure_10 = tmp5[1];
  let tmp7 = onInputFocusChange(react.useState({}), 2);
  const first1 = tmp7[0];
  closure_12 = tmp7[1];
  let tmp9 = onInputFocusChange(react.useState({}), 2);
  [c13, c14] = tmp9;
  let tmp10 = onInputFocusChange(react.useState(false), 2);
  const first2 = tmp10[0];
  closure_16 = tmp10[1];
  [tmp13, c17] = onInputFocusChange(react.useState(false), 2);
  const tmp12 = onInputFocusChange(react.useState(false), 2);
  [c18, c19] = onInputFocusChange(react.useState(false), 2);
  const tmp14 = onInputFocusChange(react.useState(false), 2);
  [c20, c21] = onInputFocusChange(react.useState(false), 2);
  const tmp15 = onInputFocusChange(react.useState(false), 2);
  let tmp16 = onInputFocusChange(react.useState(null), 2);
  [c22, c23] = tmp16;
  let tmp17 = onInputFocusChange(react.useState({}), 2);
  [c24, c25] = tmp17;
  let closure_26 = react.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const tmp = _undefined42((arg0) => {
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
  const items3 = [stateFromStores];
  const memo = react.useMemo(() => {
    let schema;
    if (stateFromStores != null) {
      schema = stateFromStores.schema;
    }
    if (schema == null) {
      schema = [];
    }
    return schema;
  }, items3);
  let obj3 = projectId(onSaved[14]);
  const guildId = obj3.useConjureSettingsGuildId(projectId, flag);
  const items4 = [memo, stateFromStores];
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
  }, items4);
  let found = memo.filter((type) => "secret" !== type.type);
  map = new Map(memo1.map((name) => {
    const items = [name.name, name];
    return items;
  }));
  let obj4 = projectId(onSaved[15]);
  let result = obj4.conjureSettingsRequestNamedKeys(scopeKeys);
  const found1 = result.filter((item) => {
    let closure_0 = item;
    const someResult = found.some((key) => key.key === closure_0) || map.has(item);
    return someResult;
  });
  const shortLinks = tmp19;
  let result1 = null;
  if (null != stateFromStores) {
    const tmp2Result = tmp2(tmp3[15]);
    result1 = tmp2Result.conjureSettingsRequestSections(found1, stateFromStores);
  }
  let found2 = found;
  if (found1.length > 0) {
    found2 = found.filter((key) => found1.includes(key.key));
  }
  const tmp2Result7 = tmp2(tmp3[16]);
  closure_33 = tmp2Result7.conjureMissingRequiredSettings(found2.map((def) => {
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
  let found3 = memo1;
  const conjureMissingRequiredSettings = tmp2(tmp3[16]).conjureMissingRequiredSettings;
  tmp2(tmp3[16]);
  if (found1.length > 0) {
    found3 = memo1.filter((name) => found1.includes(name.name));
  }
  closure_34 = conjureMissingRequiredSettings(found3.flatMap((def) => {
    let items;
    if (null == def.def) {
      items = [];
    } else {
      items = [{ def: def.def, value: first1[def.name], secretStored: def.set }];
      const obj = { def: def.def, value: first1[def.name], secretStored: def.set };
    }
    return items;
  }));
  const items5 = [memo, first1, stateFromStores, values];
  memo2 = obj.useMemo(() => {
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
    const obj2 = {};
    const obj3 = conjureSettingValues;
    const merged = Object.assign(obj3.conjureSettingValuesSubmission(stateFromStores, first));
    const obj4 = conjureSettingValues;
    const merged1 = Object.assign(obj4.conjureSecretsSubmission(memo, obj));
    return obj2;
  }, items5);
  let conjureSetupItemsResult = null;
  if (found1.length > 0) {
    conjureSetupItemsResult = null;
    if (null != stateFromStores) {
      let obj5 = { values, secrets: first1 };
      const tmp2Result9 = tmp2(tmp3[20]);
      conjureSetupItemsResult = tmp2Result9.conjureSetupItems(found1, stateFromStores, obj5);
    }
  }
  let items6 = conjureSetupItemsResult;
  const conjureSetupNeededText = tmp2(tmp3[20]).conjureSetupNeededText;
  tmp2(tmp3[20]);
  if (conjureSetupItemsResult == null) {
    items6 = [];
  }
  const found4 = items6.filter((needed) => needed.needed);
  result2 = conjureSetupNeededText(found4.map((label) => label.label));
  let items13;
  if (result1 != null) {
    items13 = result1.valueKeys;
  }
  if (items13 == null) {
    items13 = [];
  }
  const mapped = items13.map((item) => {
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
  const found6 = found.find((key) => key.key === c22);
  if (null != found6) {
    draftErrorOfResult = draftErrorOf(found6);
  }
  let someResult = memo.some((type) => "game" === type.type && true === c24[type.key]);
  c39 = someResult;
  let tmp31 = (null != memo2.values || null != memo2.secrets || null != key) && !someResult;
  closure_40 = tmp31;
  const items7 = [tmp31, key, someResult, notifyAgent, onSaved, projectId, first2, result2, memo2];
  let tmp33 = null;
  const callback = obj.useCallback(flag(function*(arg0, value) {
    let closure_0;
    let closure_2;
    let intl;
    let obj4;
    let obj9;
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
            const tmp75 = c39;
            if (tmp75) {
              c5 = 3;
              return { value: false, done: true };
            } else if (null != key) {
              _undefined3(true);
              _undefined4(tmp31);
              c5 = 3;
              return { value: false, done: true };
            } else {
              const tmp76 = closure_40;
              if (tmp76) {
                const tmp32 = first2;
                if (!tmp32) {
                  closure_16(true);
                  _undefined2(false);
                  c3 = 2;
                  c4 = 3;
                  c5 = 1;
                  const obj5 = { value: obj4.submitProjectSettings(projectId, memo2), done: false };
                  obj4 = projectId(onSaved[21]);
                  return obj5;
                }
              }
              c5 = 3;
              return { value: true, done: true };
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_16(false);
          throw onSaved;
        } else if (2 === c4) {
          closure_129_17(true);
          c3 = 0;
          closure_129_16(false);
          c5 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_129_16(false);
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          rebuildRequired = value.rebuildRequired;
          incomplete = "" !== closure_129_36;
          const obj7 = { rebuildRequired, notifyAgent: closure_129_1, incomplete };
          const obj8 = projectId(onSaved[22]);
          const result = obj8.settleProjectSettingsSave(closure_129_0, obj7);
          closure_129_10({});
          closure_129_12({});
          closure_129_14({});
          closure_129_19(false);
          closure_129_21(false);
          if (incomplete) {
            const obj = { text: intl.formatToPlainString(incomplete(onSaved[18])["xfz7+k"], obj9), variant: "success" };
            const showToast = projectId(onSaved[23]).showToast;
            const tmp7 = projectId(onSaved[23]);
            intl = projectId(onSaved[17]).intl;
            obj9 = { items: closure_129_36 };
            showToast(obj);
          } else if (closure_129_2 != null) {
            closure_129_2();
          }
          c3 = 0;
          closure_129_16(false);
          c5 = 3;
          return { value: true, done: true };
        }
      } catch (tmp45) {
        onSaved = tmp45;
        if (0 === c3) {
          c5 = 3;
          throw tmp45;
        } else if (1 === tmp47) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  }), items7);
  if (tmp13) {
    let tmp34 = c13;
    let obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: intl.string(notifyAgent(tmp3[18])["A5TC+K"]) };
    let Text = tmp2(tmp3[34]).Text;
    intl = tmp2(tmp3[17]).intl;
    tmp33 = c13(Text, obj6);
  }
  let tmp36 = c14;
  let obj7 = { style: tmp19 ? tmp.setupForm : tmp.section, children: null };
  let tmp38 = null;
  if (null != note) {
    let str = "";
    tmp38 = null;
    if ("" !== note) {
      const tmp39 = c13;
      const tmp40 = notifyAgent;
      let obj8 = { text: note, variant: "body-sm/normal", color: "text-default", shortLinks: tmp19 };
      tmp38 = c13(notifyAgent(tmp3[25]), obj8);
    }
  }
  const items8 = [tmp38, , , ];
  let tmp41 = null;
  if (null != stateFromStores) {
    tmp41 = null;
    if (0 === found.length) {
      tmp41 = null;
      if (0 === memo1.length) {
        const tmp42 = c13;
        let obj9 = { variant: "body-sm/normal", color: "text-muted", children: intl2.string(notifyAgent(tmp3[18]).lJJayk) };
        const Text2 = tmp2(tmp3[34]).Text;
        intl2 = tmp2(tmp3[17]).intl;
        tmp41 = c13(Text2, obj9);
      }
    }
  }
  items8[1] = tmp41;
  if (found1.length > 0) {
    let tmp36Result4;
    let result3;
    if (null != result1) {
      function renderScoped(item) {
        let closure_0 = item;
        const value = map.get(item);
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
      let tmp46 = null;
      const tmp45 = first2;
      if (result1.secretKeys.length > 0) {
        let tmp47 = c13;
        let obj10 = { title: intl3.string(notifyAgent(tmp3[18])["xEfQj/"]), children: secretKeys.map(renderScoped) };
        let tmp49 = notifyAgent(tmp3[36]);
        intl3 = tmp2(tmp3[17]).intl;
        secretKeys = result1.secretKeys;
        tmp46 = c13(tmp49, obj10);
      }
      const items9 = [tmp46, ];
      let tmp36Result3 = null;
      if (result1.valueKeys.length > 0) {
        let obj11 = { style: tmp.section, children: items11 };
        let tmp36Result = null;
        if (result1.sectioned) {
          let tmp52 = c13;
          const obj12 = { style: tmp.sectionHeader, children: items10 };
          const obj13 = { variant: "heading-sm/semibold", children: intl4.string(notifyAgent(tmp3[18])["I+6HlE"]) };
          const Heading = tmp2(tmp3[34]).Heading;
          intl4 = tmp2(tmp3[17]).intl;
          let tmp53 = notifyAgent;
          items10 = [c13(Heading, obj13), ];
          const obj14 = { variant: "body-xs/normal", color: "text-muted", children: intl5.string(notifyAgent(tmp3[18]).ZyFI3A) };
          const Text3 = tmp2(tmp3[34]).Text;
          intl5 = tmp2(tmp3[17]).intl;
          items10[1] = c13(Text3, obj14);
          tmp36Result = tmp36(tmp37, obj12);
        }
        items11 = [tmp36Result, ];
        const valueKeys2 = result1.valueKeys;
        items11[1] = valueKeys2.map(renderScoped);
        tmp36Result3 = tmp36(tmp37, obj11);
      }
      const obj15 = { children: items9 };
      items9[1] = tmp36Result3;
      tmp36Result4 = tmp36(tmp45, obj15);
    }
    const obj16 = { fields: tmp36(onFocus, obj7), secretFields: tmp36(onFocus, obj17), loaded: null != stateFromStores, valueCount: found.length, secretCount: memo1.length, isScoped: found1.length > 0, progress: tmp56, status: null, statusIsError: null, canSave: null, saving: null, submit: null, validate: null };
    items8[2] = tmp36Result4;
    items8[3] = tmp33;
    obj7.children = items8;
    let tmp54 = c13;
    obj17 = { style: tmp.section, children: items12 };
    const obj18 = { variant: "body-xs/normal", color: "text-muted", children: intl6.string(notifyAgent(tmp3[18]).jgDBJZ) };
    const Text4 = tmp2(tmp3[34]).Text;
    intl6 = tmp2(tmp3[17]).intl;
    let tmp55 = notifyAgent;
    items12 = [c13(Text4, obj18), memo1.map(renderSecret), tmp33];
    tmp56 = null;
    if (null != conjureSetupItemsResult) {
      tmp56 = { filled: conjureSetupItemsResult.filter(f120129).length, total: conjureSetupItemsResult.length };
      const obj19 = { filled: conjureSetupItemsResult.filter(f120129).length, total: conjureSetupItemsResult.length };
    }
    if (null != found6) {
      if (null != draftErrorOfResult) {
        const tmp2Result11 = tmp2(tmp3[20]);
        result3 = tmp2Result11.conjureSetupFieldErrorText(found6.label, draftErrorOfResult);
      }
      obj16.status = result3;
      obj16.statusIsError = null != draftErrorOfResult;
      obj16.canSave = tmp31;
      obj16.saving = first2;
      obj16.submit = callback;
      obj16.validate = function validate() {
        let tmp2;
        if (0 !== closure_33.length) {
          let str;
          _undefined22(true);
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
    result3 = null;
    if (null != conjureSetupItemsResult) {
      const tmp2Result12 = tmp2(tmp3[20]);
      result3 = tmp2Result12.conjureSetupStatusText(conjureSetupItemsResult);
    }
  }
  tmp36Result4 = found.map(renderValueSetting);
};
