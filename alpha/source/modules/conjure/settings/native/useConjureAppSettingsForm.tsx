// Module ID: 19019
// Function ID: 19020
// Name: useConjureAppSettingsForm
// Dependencies: [5, 32, 19, 17, 5134, 5075, 5146, 1389, 7831, 21, 5204, 575, 504, 19020, 19022, 19023, 1113, 4345, 15122, 19024, 15121, 19025, 5917, 6908, 19026, 6816, 6906, 6909, 19038, 19042, 7415, 6930, 19043, 5725, 5739, 19044, 7697, 6817, 6832, 5821, 5634, 11591, 19021, 19045, 2]
// Exports: default

// Module 19019 (useConjureAppSettingsForm)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5634 */;
import ChannelPickerActionSheetDefault from "ChannelPickerActionSheet" /* 11591 */;
import conjureSettingValues from "conjureSettingValues" /* 15122 */;
import conjureSetupForm from "conjureSetupForm" /* 19024 */;
import ConjureGuildPickerSheetDefault from "ConjureGuildPickerSheet" /* 19045 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GuildChannelStore from "GuildChannelStore" /* 5134 */;
import GuildStore from "GuildStore" /* 5075 */;
import RelationshipStore from "RelationshipStore" /* 5146 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7831 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let c5, channels, map;

let closure_12;
let closure_14;
let map1;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let tmp;
const useConjureSettingPickerOptions = tmp(19020);
function ConjureChannelSettingRow(guildId) {
  let TableRowTrailingText;
  let disabled;
  let fallback;
  let hint;
  let obj5;
  let shortLinks;
  let tmp5Result;
  let tmpResult3;
  guildId = guildId.guildId;
  const def = guildId.def;
  ({ hint, value: dependencyMap, onChange: _asyncToGenerator } = guildId);
  let c4;
  let found;
  let tmp = guildId;
  let tmp2 = dependencyMap;
  ({ shortLinks, disabled, fallback } = guildId);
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
  if (null != guildId) {
    if (null != stateFromStores) {
      let channelName;
      const tmpResult = tmp(7697);
      const result = tmpResult.conjureSettingChannels(stateFromStores, def.channel_filter);
      c4 = result;
      found = result.find((id) => id.id === dependencyMap);
      if (found == null) {
        found = null;
      }
      const TableRowGroup = tmp(6908).TableRowGroup;
      let obj2 = {
        label: def.label,
        subLabel: tmp5Result,
        arrow: true,
        disabled,
        trailing: closure_12(TableRowTrailingText, obj5),
        onPress() {
              let intl;
              let obj2;
              let obj3;
              let tmp2;
              let tmp = ActionSheetActionCreators;
              const showActionSheet = tmp.showActionSheet;
              const obj = { content: authStore2(tmp2, obj2), key: "ConjureSettingsChannelSheet", stackingBehavior: "stack" };
              obj2 = {
                header: obj3,
                guild: GuildStore.getGuild(guildId),
                channels,
                selectedChannel: found,
                noChannelOptionLabel: intl.string(_modDef4345["jtBVV+"]),
                onSelect(id) {
                  let str;
                  const tmp = closure_1_3;
                  if (id != null) {
                    str = id.id;
                  }
                  if (str == null) {
                    str = "";
                  }
                  return tmp(str);
                }
              };
              obj3 = { title: def.label };
              tmp2 = ChannelPickerActionSheetDefault;
              intl = intl7.intl;
              showActionSheet(obj);
            }
      };
      tmp5Result = undefined;
      const TableRow = tmp(6817).TableRow;
      if (null != hint) {
        let obj3 = { variant: "body-xs/medium", color: "text-subtle", children: tmpResult3.conjureLinkedNodes(hint, "body-xs/medium", shortLinks) };
        const Text = tmp(5725).Text;
        let str = "body-xs/medium";
        tmpResult3 = tmp(19026);
        tmp5Result = tmp5(Text, obj3);
      }
      TableRowTrailingText = tmp(6832).TableRowTrailingText;
      if (null != found) {
        const tmpResult4 = tmp(5821);
        channelName = tmpResult4.computeChannelName(found, UserStore, RelationshipStore, true);
      } else {
        let intl = tmp(1113).intl;
        channelName = intl.string(def(4345).iZIF9m);
      }
      const obj4 = { hasIcons: false, children: closure_12(TableRow, obj2) };
      obj5 = { text: channelName };
      return closure_12(TableRowGroup, obj4);
    }
  }
  return fallback;
}
function ConjurePickerSettingRow(guildId) {
  let _undefined;
  let _undefined2;
  let disabled;
  let fallback;
  let hint;
  let obj6;
  let shortLinks;
  let tmp10Result;
  let tmp4Result2;
  let value;
  guildId = guildId.guildId;
  const def = guildId.def;
  ({ hint, value, onChange: dependencyMap } = guildId);
  let c4;
  let closure_5;
  let tmp = def;
  let tmp2 = dependencyMap;
  ({ shortLinks, disabled, fallback } = guildId);
  let tmp3 = def(19020)(guildId, def);
  let tmp4 = guildId;
  let obj = guildId(19020);
  const result = obj.conjureSettingPickedIds(value);
  let c3 = result;
  let tmp5 = guildId(19021);
  let tmp6 = null;
  const useConjureMemberRequests = tmp5.useConjureMemberRequests;
  if ("user" === def.type) {
    tmp6 = guildId;
  }
  const conjureMemberRequests = useConjureMemberRequests(tmp6, result);
  if (null != guildId) {
    if (null != tmp3) {
      let formatToPlainStringResult;
      const tmp4Result = tmp4(19020);
      const withSavedPicksResult = tmp4Result.withSavedPicks(tmp3, value, (id) => ({ id, label: id }));
      c4 = withSavedPicksResult;
      closure_5 = tmp12;
      if (true === def.multiple) {
        const intl2 = tmp4(1113).intl;
        let obj2 = { count: result.length };
        formatToPlainStringResult = intl2.formatToPlainString(tmp(4345)["LPs/Pv"], obj2);
      } else {
        const found = withSavedPicksResult.find((id) => id.id === c3[0]);
        formatToPlainStringResult = undefined;
        if (found != null) {
          formatToPlainStringResult = found.label;
        }
        if (formatToPlainStringResult == null) {
          const intl = tmp4(1113).intl;
          formatToPlainStringResult = intl.string(tmp(4345).rn7w7I);
        }
      }
      const TableRowGroup = tmp4(6908).TableRowGroup;
      const obj3 = {
        label: def.label,
        subLabel: tmp10Result,
        arrow: true,
        disabled,
        trailing: closure_12(tmp4(6832).TableRowTrailingText, obj6),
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
                selected: _undefined2.filter((id) => _undefined.includes(id.id)),
                onSubmit(arr) {
                  const mapped = arr.map((id) => id.id);
                  let tmp3 = mapped;
                  const tmp2 = closure_1_2;
                  if (!closure_1_5) {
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
              const tmp4 = authStore2;
              const tmp5 = ConjureGuildPickerSheetDefault;
              if (closure_5) {
                num = useConjureSettingPickerOptions.MAX_CONJURE_SETTING_PICKS;
              }
              const obj2 = { content: tmp4(tmp5, obj), key: "ConjureSettingsPickerSheet", stackingBehavior: "stack" };
              showActionSheet(obj2);
            }
      };
      tmp10Result = undefined;
      const TableRow = tmp4(6817).TableRow;
      if (null != hint) {
        const obj4 = { variant: "body-xs/medium", color: "text-subtle", children: tmp4Result2.conjureLinkedNodes(hint, "body-xs/medium", shortLinks) };
        const Text = tmp4(5725).Text;
        let str = "body-xs/medium";
        tmp4Result2 = tmp4(19026);
        tmp10Result = tmp10(Text, obj4);
      }
      const obj5 = { hasIcons: false, children: closure_12(TableRow, obj3) };
      obj6 = { text: formatToPlainStringResult };
      return closure_12(TableRowGroup, obj5);
    }
  }
  return fallback;
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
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
let closure_15 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureAppSettingsForm.tsx");

export default function useConjureAppSettingsForm(projectId) {
  let _undefined;
  let _undefined2;
  let _undefined22;
  let _undefined3;
  let _undefined4;
  let _undefined42;
  let c12;
  let c13;
  let c16;
  let c17;
  let c18;
  let c19;
  let c20;
  let c21;
  let c22;
  let c23;
  let c24;
  let closure_11;
  let closure_4;
  let closure_9;
  let draftErrorOfResult;
  let first1;
  let first2;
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
  let onFocus;
  let secretKeys;
  let tmp13;
  let tmp56;
  let values;
  const f117917 = (filled) => filled.filled;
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
  react = undefined;
  values = undefined;
  closure_9 = undefined;
  first1 = undefined;
  closure_11 = undefined;
  c12 = undefined;
  c13 = undefined;
  first2 = undefined;
  closure_15 = undefined;
  c16 = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  c22 = undefined;
  c23 = undefined;
  c24 = undefined;
  let closure_32;
  let closure_33;
  let memo2;
  let result2;
  let key;
  let c38;
  let closure_39;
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
        formatToPlainStringResult = intl3.formatToPlainString(_modDef4345.kDApFd, obj2);
      } else if ("max" === result.kind) {
        const intl2 = intl7.intl;
        const obj3 = { max: result.max };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4345["5ft/Ii"], obj3);
      } else {
        const intl = intl7.intl;
        formatToPlainStringResult = intl.string(_modDef4345["0A2STI"]);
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
      const intl = projectId(onSaved[16]).intl;
      stringResult = intl.string(notifyAgent(onSaved[17])["4kCM6H"]);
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
          const intl2 = projectId(onSaved[16]).intl;
          const formatToPlainString = intl2.formatToPlainString;
          const obj = { hosts: hosts.join(", ") };
          hosts = def.hosts;
          const Ww9HFO = notifyAgent(onSaved[17]).Ww9HFO;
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
    let tmp19;
    let tmp30;
    let tmp35Result;
    let tmp36Result;
    let tmp42;
    let tmp9;
    let tmp = hintFor(found);
    key = found.key;
    if ("select" === found.type) {
      if (true === found.multiple) {
        let items = first[found.key];
        if (items == null) {
          let tmp57;
          if (stateFromStores != null) {
            tmp57 = stateFromStores.values[found.key];
          }
          items = tmp57;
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
                    c16(false);
                    key = tmp2.key;
                    c22((arg0) => {
                      let tmp = null;
                      if (arg0 !== key) {
                        tmp = arg0;
                      }
                      return tmp;
                    });
                    closure_9((arg0) => {
                      const obj = {};
                      const merged = Object.assign(arg0);
                      obj[key] = found;
                      return obj;
                    });
                  }
                };
                const TableCheckboxRow = projectId(onSaved[25]).TableCheckboxRow;
                return c12(TableCheckboxRow, obj, label.value);
              })
        };
        conjureLinkedNodesResult = undefined;
        const TableRowGroup2 = projectId(onSaved[23]).TableRowGroup;
        const tmp59 = c12;
        const tmp60 = projectId;
        const tmp61 = onSaved;
        if (null != tmp) {
          const tmp60Result = tmp60(tmp61[24]);
          conjureLinkedNodesResult = tmp60Result.conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
        }
        options1 = found.options;
        if (options1 == null) {
          options1 = [];
        }
        return tmp59(TableRowGroup2, obj2, key);
      }
    }
    if ("select" === found.type) {
      let tmp46 = first[found.key];
      if (tmp46 == null) {
        let tmp48;
        if (stateFromStores != null) {
          tmp48 = stateFromStores.values[found.key];
        }
        tmp46 = tmp48;
      }
      let tmp52;
      const TableRadioGroup = projectId(onSaved[26]).TableRadioGroup;
      const tmp49 = c12;
      const tmp50 = projectId;
      const tmp51 = onSaved;
      if (typeof tmp46 === "string") {
        tmp52 = tmp46;
      }
      const obj3 = {
        hasIcons: false,
        defaultValue: tmp52,
        onChange(arg0) {
            found = arg0;
            c16(false);
            c22((arg0) => {
              let tmp = null;
              if (arg0 !== key) {
                tmp = arg0;
              }
              return tmp;
            });
            closure_9((arg0) => {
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
            return _undefined(found(onSaved[27]).TableRadioRow, obj, label.value);
          })
      };
      conjureLinkedNodesResult1 = undefined;
      if (null != tmp) {
        const tmp50Result = tmp50(tmp51[24]);
        conjureLinkedNodesResult1 = tmp50Result.conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
      }
      ({ label: obj8.accessibilityLabel, options } = found);
      if (options == null) {
        options = [];
      }
      return tmp49(TableRadioGroup, obj3, key);
    } else {
      let tmp35Result1;
      if ("checkbox" === found.type) {
        const TableRowGroup = projectId(onSaved[23]).TableRowGroup;
        const obj4 = {
          label: found.label,
          subLabel: tmp35Result,
          checked: true === tmp42,
          disabled: first2,
          onPress(arg0) {
                found = arg0;
                c16(false);
                c22((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_9((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              }
        };
        tmp35Result = undefined;
        let TableCheckboxRow = projectId(onSaved[25]).TableCheckboxRow;
        if (null != tmp) {
          const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: tmp36Result.conjureLinkedNodes(tmp, "body-xs/medium", tmp38) };
          const Text = tmp36(tmp37[33]).Text;
          tmp36Result = projectId(onSaved[24]);
          tmp35Result = tmp35(Text, obj5);
        }
        tmp42 = first[found.key];
        if (tmp42 == null) {
          let tmp43;
          if (stateFromStores != null) {
            tmp43 = stateFromStores.values[found.key];
          }
          tmp42 = tmp43;
        }
        const obj6 = { hasIcons: false, children: c12(TableCheckboxRow, obj4) };
        tmp35Result1 = tmp35(TableRowGroup, obj6, key);
      } else if ("game" === found.type) {
        const obj7 = {
          def: found,
          hint: tmp,
          shortLinks,
          value: tmp30,
          pickingEmpty: true === _undefined3[found.key],
          disabled: first2,
          onChange(arg0) {
                found = arg0;
                c16(false);
                c22((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_9((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
          onPickingEmptyChange(arg0) {
                return closure_25(found.key, arg0);
              }
        };
        tmp30 = first[found.key];
        const tmp24 = c12;
        const tmp27 = notifyAgent(onSaved[28]);
        if (tmp30 == null) {
          let tmp32;
          if (stateFromStores != null) {
            tmp32 = stateFromStores.values[found.key];
          }
          tmp30 = tmp32;
        }
        tmp35Result1 = tmp24(tmp27, obj7, found.key);
      } else {
        if ("role" !== found.type) {
          if ("user" !== found.type) {
            if ("channel" === found.type) {
              let obj = {
                guildId,
                def: found,
                hint: tmp,
                shortLinks,
                value: tmp9,
                disabled: first2,
                onChange(arg0) {
                            found = arg0;
                            c16(false);
                            c22((arg0) => {
                              let tmp = null;
                              if (arg0 !== key) {
                                tmp = arg0;
                              }
                              return tmp;
                            });
                            closure_9((arg0) => {
                              const obj = {};
                              const merged = Object.assign(arg0);
                              obj[key] = found;
                              return obj;
                            });
                          },
                fallback: renderTextSetting(found, tmp)
              };
              tmp9 = first[found.key];
              const tmp4 = c12;
              const tmp5 = c16;
              if (tmp9 == null) {
                let tmp11;
                if (stateFromStores != null) {
                  tmp11 = stateFromStores.values[found.key];
                }
                tmp9 = tmp11;
              }
              tmp35Result1 = tmp4(tmp5, obj, key);
            } else {
              let tmp2 = renderTextSetting;
              tmp35Result1 = renderTextSetting(found, tmp);
            }
          }
        }
        const obj9 = {
          guildId,
          def: found,
          hint: tmp,
          shortLinks,
          value: tmp19,
          disabled: first2,
          onChange(arg0) {
                found = arg0;
                c16(false);
                c22((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_9((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
          fallback: renderTextSetting(found, tmp)
        };
        tmp19 = first[found.key];
        const tmp14 = c12;
        const tmp15 = c17;
        if (tmp19 == null) {
          let tmp21;
          if (stateFromStores != null) {
            tmp21 = stateFromStores.values[found.key];
          }
          tmp19 = tmp21;
        }
        tmp35Result1 = tmp14(tmp15, obj9, key);
      }
      return tmp35Result1;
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
    const tmp2 = closure_31;
    if (tmp2) {
      let tmp74Result;
      const obj2 = {
        accessibilityLabel: obj5.conjureFieldAccessibilityLabel(key.label, true !== key.required),
        accessibilityHint: key.hint,
        required: true === key.required,
        description: stringResult,
        onChange(arg0) {
            key = arg0;
            c16(false);
            key = key.key;
            c22((arg0) => {
              let tmp = null;
              if (arg0 !== key) {
                tmp = arg0;
              }
              return tmp;
            });
            closure_9((arg0) => {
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
      obj5 = projectId(onSaved[29]);
      if (true === key.requires_rebuild) {
        const intl3 = projectId(onSaved[16]).intl;
        stringResult = intl3.string(notifyAgent(onSaved[17])["4kCM6H"]);
      }
      const obj3 = { style: closure_4.setupField, children: items };
      const obj4 = { label: null, help: null, optional: true !== key.required };
      ({ label: obj7.label, hint: obj7.help } = key);
      items = [c12(notifyAgent(onSaved[29]), obj4), ];
      const tmp49 = c13;
      const tmp50 = onBlur;
      if (true === key.multiline) {
        const obj6 = { value: str12 };
        const TextArea2 = projectId(onSaved[30]).TextArea;
        const merged = Object.assign(obj2);
        str12 = "";
        const tmp62 = c12;
        if (typeof obj === "string") {
          str12 = obj;
        }
        tmp74Result = tmp62(TextArea2, obj6);
      } else {
        const obj8 = { autoComplete: "off", autoCapitalize: "none", autoCorrect: false, keyboardType: tmp56, errorMessage: tmp58, value: str10 };
        const TextInput2 = projectId(onSaved[31]).TextInput;
        const merged1 = Object.assign(obj2);
        tmp56 = undefined;
        const tmp74 = c12;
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
        if (c19) {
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
                c16(false);
                key = key.key;
                c22((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_9((arg0) => {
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
        const TextArea = projectId(onSaved[30]).TextArea;
        const tmp23 = c12;
        if (c17) {
          if (closure_32.includes(key.key)) {
            const intl2 = projectId(onSaved[16]).intl;
            stringResult1 = intl2.string(notifyAgent(onSaved[17])["PW1+MY"]);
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
                c16(false);
                key = key.key;
                c22((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_9((arg0) => {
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
        const obj10 = { style: closure_4.linkedField, children: items1 };
        const TextInput = projectId(onSaved[31]).TextInput;
        const tmp68 = c13;
        const tmp69 = onBlur;
        const tmp71 = c12;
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
        if (c17) {
          if (closure_32.includes(key.key)) {
            const intl = projectId(onSaved[16]).intl;
            stringResult2 = intl.string(notifyAgent(onSaved[17])["PW1+MY"]);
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
          tmp18 = c12(notifyAgent(onSaved[24]), obj20);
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
    const tmp2 = closure_31;
    if (tmp2) {
      const def2 = value.def;
      const obj2 = {
        label,
        help: hint,
        hosts,
        stored: value.set,
        replacing: true === c12[value.name],
        onReplace() {
            let name;
            return c13((arg0) => {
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
            closure_1_11((arg0) => {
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
      const tmp49 = c12;
      const tmp52 = notifyAgent(onSaved[32]);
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
        if (true !== c12[value.name]) {
          const obj3 = { style: closure_4.secretRow, children: items1 };
          const obj4 = { style: closure_4.secretRowInfo, children: items };
          const obj5 = { variant: "body-sm/medium", color: "text-default", children: label };
          items = [c12(projectId(onSaved[33]).Text, obj5), c12(projectId(onSaved[33]).Text, { variant: "body-sm/normal", color: "text-muted", children: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), ];
          let tmp36 = null;
          if (null != tmp4) {
            const obj6 = { text: tmp4, variant: "body-xs/normal", color: "text-muted" };
            tmp36 = c12(notifyAgent(onSaved[24]), obj6);
          }
          items[2] = tmp36;
          items1 = [_undefined(onBlur, obj4), ];
          const obj7 = {
            variant: "secondary",
            size: "sm",
            text: intl2.string(notifyAgent(onSaved[17]).RsvBGf),
            accessibilityLabel: intl3.formatToPlainString(notifyAgent(onSaved[17]).WjoM7z, obj8),
            disabled: first2,
            onPress() {
                    let name;
                    return c13((arg0) => {
                      const obj = {};
                      const merged = Object.assign(arg0);
                      obj[name.name] = true;
                      return obj;
                    });
                  }
          };
          const Button = tmp32(onSaved[34]).Button;
          intl2 = tmp32(onSaved[16]).intl;
          intl3 = tmp32(onSaved[16]).intl;
          obj8 = { label };
          items1[1] = c12(Button, obj7);
          tmp6Result = tmp28(tmp29, obj3, value.name);
        }
        return tmp6Result;
      }
      let obj = { style: closure_4.linkedField, children: items2 };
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
            closure_1_11((arg0) => {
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
      const TextInput = projectId(onSaved[31]).TextInput;
      const tmp10 = projectId;
      const tmp6 = _undefined;
      const tmp7 = onBlur;
      const tmp9 = c12;
      if (value.set) {
        str = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
      }
      str2 = first1[value.name];
      if (str2 == null) {
        str2 = "";
      }
      let name = value.name;
      stringResult = undefined;
      if (c17) {
        if (closure_32.includes(name)) {
          const intl = tmp10(onSaved[16]).intl;
          stringResult = intl.string(notifyAgent(onSaved[17])["PW1+MY"]);
        }
      }
      items2 = [tmp9(TextInput, obj9), ];
      let tmp23 = null;
      if (null != tmp4) {
        const obj10 = { text: tmp4, variant: "body-xs/normal", color: "text-muted" };
        tmp23 = c12(notifyAgent(onSaved[24]), obj10);
      }
      items2[1] = tmp23;
      tmp6Result = tmp6(tmp7, obj, value.name);
    }
  }
  let tmp = closure_15();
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
  let obj2 = projectId(onSaved[12]);
  let items2 = [closure_11];
  const stateFromStores = obj2.useStateFromStores(items2, () => ConjureSettingsStore.getSettings(projectId));
  [values, closure_9] = react.useState({});
  [first1, closure_11] = react.useState({});
  let tmp9 = _slicedToArray(react.useState({}), 2);
  [c12, c13] = tmp9;
  [first2, closure_15] = react.useState(false);
  [tmp13, c16] = _slicedToArray(react.useState(false), 2);
  const tmp12 = _slicedToArray(react.useState(false), 2);
  let tmp14 = _slicedToArray(react.useState(false), 2);
  [c17, c18] = tmp14;
  let tmp15 = _slicedToArray(react.useState(false), 2);
  [c19, c20] = tmp15;
  [c21, c22] = _slicedToArray(react.useState(null), 2);
  const tmp16 = _slicedToArray(react.useState(null), 2);
  [c23, c24] = _slicedToArray(react.useState({}), 2);
  const tmp17 = _slicedToArray(react.useState({}), 2);
  let closure_25 = react.useCallback((arg0, arg1) => {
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
  let obj3 = projectId(onSaved[13]);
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
  let obj4 = projectId(onSaved[14]);
  let result = obj4.conjureSettingsRequestNamedKeys(scopeKeys);
  const found1 = result.filter((item) => {
    let closure_0 = item;
    const someResult = found.some((key) => key.key === closure_0) || map.has(item);
    return someResult;
  });
  let tmp19 = found1.length > 0;
  const shortLinks = tmp19;
  let result1 = null;
  if (null != stateFromStores) {
    const tmp2Result = tmp2(tmp3[14]);
    result1 = tmp2Result.conjureSettingsRequestSections(found1, stateFromStores);
  }
  let found2 = found;
  if (tmp19) {
    found2 = found.filter((key) => found1.includes(key.key));
  }
  const tmp2Result7 = tmp2(tmp3[15]);
  closure_32 = tmp2Result7.conjureMissingRequiredSettings(found2.map((def) => {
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
  const conjureMissingRequiredSettings = tmp2(tmp3[15]).conjureMissingRequiredSettings;
  tmp2(tmp3[15]);
  if (tmp19) {
    found3 = memo1.filter((name) => found1.includes(name.name));
  }
  closure_33 = conjureMissingRequiredSettings(found3.flatMap((def) => {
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
  if (tmp19) {
    conjureSetupItemsResult = null;
    if (null != stateFromStores) {
      let obj5 = { values, secrets: first1 };
      const tmp2Result9 = tmp2(tmp3[19]);
      conjureSetupItemsResult = tmp2Result9.conjureSetupItems(found1, stateFromStores, obj5);
    }
  }
  let items6 = conjureSetupItemsResult;
  const conjureSetupNeededText = tmp2(tmp3[19]).conjureSetupNeededText;
  tmp2(tmp3[19]);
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
  const found6 = found.find((key) => key.key === c21);
  if (null != found6) {
    draftErrorOfResult = draftErrorOf(found6);
  }
  let someResult = memo.some((type) => "game" === type.type && true === c23[type.key]);
  c38 = someResult;
  const tmp31 = (null != memo2.values || null != memo2.secrets || null != key) && !someResult;
  closure_39 = tmp31;
  const items7 = [tmp31, key, someResult, notifyAgent, onSaved, projectId, first2, result2, memo2];
  let tmp33 = null;
  const callback = obj.useCallback(onInputFocusChange(function*(arg0, value) {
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
            const tmp75 = c38;
            if (tmp75) {
              c5 = 3;
              return { value: false, done: true };
            } else if (null != key) {
              _undefined3(true);
              _undefined4(tmp31);
              c5 = 3;
              return { value: false, done: true };
            } else {
              const tmp76 = closure_39;
              if (tmp76) {
                const tmp32 = first2;
                if (!tmp32) {
                  closure_15(true);
                  _undefined2(false);
                  c3 = 2;
                  c4 = 3;
                  c5 = 1;
                  const obj5 = { value: obj4.submitProjectSettings(projectId, memo2), done: false };
                  obj4 = projectId(onSaved[20]);
                  return obj5;
                }
              }
              c5 = 3;
              return { value: true, done: true };
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_15(false);
          throw onSaved;
        } else if (2 === c4) {
          closure_129_16(true);
          c3 = 0;
          closure_129_15(false);
          c5 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_129_15(false);
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          rebuildRequired = value.rebuildRequired;
          incomplete = "" !== closure_129_35;
          const obj7 = { rebuildRequired, notifyAgent: closure_129_1, incomplete };
          const obj8 = projectId(onSaved[21]);
          const result = obj8.settleProjectSettingsSave(closure_129_0, obj7);
          closure_129_9({});
          closure_129_11({});
          closure_129_13({});
          closure_129_18(false);
          closure_129_20(false);
          if (incomplete) {
            const obj = { text: intl.formatToPlainString(incomplete(onSaved[17])["xfz7+k"], obj9), variant: "success" };
            const showToast = projectId(onSaved[22]).showToast;
            const tmp7 = projectId(onSaved[22]);
            intl = projectId(onSaved[16]).intl;
            obj9 = { items: closure_129_35 };
            showToast(obj);
          } else if (closure_129_2 != null) {
            closure_129_2();
          }
          c3 = 0;
          closure_129_15(false);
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
    let obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: intl.string(notifyAgent(tmp3[17])["A5TC+K"]) };
    let Text = tmp2(tmp3[33]).Text;
    intl = tmp2(tmp3[16]).intl;
    const tmp35 = notifyAgent;
    tmp33 = c12(Text, obj6);
  }
  let tmp36 = c13;
  const tmp37 = onBlur;
  let obj7 = { style: tmp19 ? tmp.setupForm : tmp.section, children: null };
  let tmp38 = null;
  if (null != note) {
    let str = "";
    tmp38 = null;
    if ("" !== note) {
      let obj8 = { text: note, variant: "body-sm/normal", color: "text-default", shortLinks: tmp19 };
      tmp38 = c12(notifyAgent(tmp3[24]), obj8);
    }
  }
  const items8 = [tmp38, , , ];
  let tmp41 = null;
  if (null != stateFromStores) {
    tmp41 = null;
    if (0 === found.length) {
      tmp41 = null;
      if (0 === memo1.length) {
        let tmp42 = c12;
        let obj9 = { variant: "body-sm/normal", color: "text-muted", children: intl2.string(notifyAgent(tmp3[17]).lJJayk) };
        const Text2 = tmp2(tmp3[33]).Text;
        intl2 = tmp2(tmp3[16]).intl;
        let tmp43 = notifyAgent;
        tmp41 = c12(Text2, obj9);
      }
    }
  }
  items8[1] = tmp41;
  if (tmp19) {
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
        const tmp47 = c12;
        let tmp48 = notifyAgent;
        let obj10 = { title: intl3.string(notifyAgent(tmp3[17])["xEfQj/"]), children: secretKeys.map(renderScoped) };
        let tmp49 = notifyAgent(tmp3[35]);
        intl3 = tmp2(tmp3[16]).intl;
        secretKeys = result1.secretKeys;
        tmp46 = c12(tmp49, obj10);
      }
      const items9 = [tmp46, ];
      let tmp36Result3 = null;
      if (result1.valueKeys.length > 0) {
        let obj11 = { style: tmp.section, children: items11 };
        let tmp36Result = null;
        if (result1.sectioned) {
          let tmp52 = c12;
          const obj12 = { style: tmp.sectionHeader, children: items10 };
          const obj13 = { variant: "heading-sm/semibold", children: intl4.string(notifyAgent(tmp3[17])["I+6HlE"]) };
          const Heading = tmp2(tmp3[33]).Heading;
          intl4 = tmp2(tmp3[16]).intl;
          items10 = [c12(Heading, obj13), ];
          const obj14 = { variant: "body-xs/normal", color: "text-muted", children: intl5.string(notifyAgent(tmp3[17]).ZyFI3A) };
          const Text3 = tmp2(tmp3[33]).Text;
          intl5 = tmp2(tmp3[16]).intl;
          items10[1] = c12(Text3, obj14);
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
    const obj16 = { fields: tmp36(tmp37, obj7), secretFields: tmp36(tmp37, obj17), loaded: null != stateFromStores, valueCount: found.length, secretCount: memo1.length, isScoped: tmp19, progress: tmp56, status: null, statusIsError: null, canSave: null, saving: null, submit: null, validate: null };
    items8[2] = tmp36Result4;
    items8[3] = tmp33;
    obj7.children = items8;
    obj17 = { style: tmp.section, children: items12 };
    const obj18 = { variant: "body-xs/normal", color: "text-muted", children: intl6.string(notifyAgent(tmp3[17]).jgDBJZ) };
    const Text4 = tmp2(tmp3[33]).Text;
    intl6 = tmp2(tmp3[16]).intl;
    items12 = [c12(Text4, obj18), memo1.map(renderSecret), tmp33];
    tmp56 = null;
    if (null != conjureSetupItemsResult) {
      tmp56 = { filled: conjureSetupItemsResult.filter(f117917).length, total: conjureSetupItemsResult.length };
      const obj19 = { filled: conjureSetupItemsResult.filter(f117917).length, total: conjureSetupItemsResult.length };
    }
    if (null != found6) {
      if (null != draftErrorOfResult) {
        const tmp2Result11 = tmp2(tmp3[19]);
        result3 = tmp2Result11.conjureSetupFieldErrorText(found6.label, draftErrorOfResult);
      }
      obj16.status = result3;
      obj16.statusIsError = null != draftErrorOfResult;
      obj16.canSave = tmp31;
      obj16.saving = first2;
      obj16.submit = callback;
      obj16.validate = function validate() {
        let tmp2;
        if (0 !== closure_32.length) {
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
      const tmp2Result12 = tmp2(tmp3[19]);
      result3 = tmp2Result12.conjureSetupStatusText(conjureSetupItemsResult);
    }
  }
  tmp36Result4 = found.map(renderValueSetting);
};
