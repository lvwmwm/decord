// Module ID: 20991
// Function ID: 20992
// Name: GuildSettingsAutomodRule
// Dependencies: [5, 32, 19, 20973, 20975, 13122, 21, 5398, 575, 1509, 20976, 9446, 15300, 19855, 5226, 5852, 1114, 7051, 8093, 8420, 5925, 5926, 7136, 7880, 20992, 21003, 21006, 7114, 7023, 7035, 11168, 7036, 13127, 6116, 6079, 7869, 7576, 2]
// Exports: default

// Module 20991 (GuildSettingsAutomodRule)
import nativeDefault from "native" /* 575 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import NavigatorHeader2 from "NavigatorHeader" /* 7051 */;
import ClipboardUtils from "ClipboardUtils" /* 7869 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9446 */;
import Constants from "Constants" /* 13122 */;
import AutomodStore from "AutomodStore" /* 20973 */;
import AutomodRuleUtils from "AutomodRuleUtils" /* 20976 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildSettingsAutomodRuleStore from "GuildSettingsAutomodRuleStore" /* 20975 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c1, c2, c3, c5, c6, closure_3, navigation;

let c10;
let closure_12;
let metroImportAll;
let metroImportDefault;
let obj2;
let unpackModuleId;
const useAutomodRulesList = AutomodStore.useAutomodRulesList;
({ useAutomodEditingRuleActions: metroImportDefault, useAutomodEditingRuleState: metroImportAll } = GuildSettingsAutomodRuleStore);
const MAX_RULE_NAME_LENGTH = Constants.MAX_RULE_NAME_LENGTH;
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
let c13 = "automod-delete-rule";
let obj = { stack: obj2 };
obj2 = { marginTop: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
let closure_14 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/guild_automod/native/GuildSettingsAutomodRule.tsx");

export default function GuildSettingsAutomodRule(guildId) {
  let Stack;
  let TableRow;
  let TableRowIcon;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items7;
  let items9;
  let obj13;
  let obj14;
  let obj5;
  guildId = guildId.guildId;
  const triggerType = guildId.triggerType;
  let rulesByTriggerType;
  let hasChanges;
  let isLoading;
  let closure_12;
  let key;
  let memo;
  let ref;
  let closure_16;
  let closure_17;
  let callback1;
  let name;
  let callback2;
  const contentContainerStyle = guildId.contentContainerStyle;
  let tmp2 = guildId;
  let tmp3 = rulesByTriggerType;
  let tmp = memo();
  let obj = guildId(rulesByTriggerType[9]);
  navigation = obj.useNavigation();
  const tmp5 = hasChanges(guildId);
  rulesByTriggerType = tmp5.rulesByTriggerType;
  const updateRule = tmp5.updateRule;
  const removeRule = tmp5.removeRule;
  const tmp6 = isLoading();
  const editingRule = tmp6.editingRule;
  hasChanges = tmp6.hasChanges;
  const setEditingRule = tmp6.setEditingRule;
  const tmp7 = setEditingRule();
  isLoading = tmp7.isLoading;
  const errorMessage = tmp7.errorMessage;
  const saveEditingRule = tmp7.saveEditingRule;
  const cancelEditingRule = tmp7.cancelEditingRule;
  let applicationId = null;
  if (null != editingRule) {
    applicationId = null;
    const tmp2Result = tmp2(tmp3[10]);
    if (tmp2Result.isRuleApplicationFilter(editingRule)) {
      applicationId = editingRule.triggerMetadata.applicationId;
    }
  }
  let obj3 = editingRule;
  const items = [cancelEditingRule];
  const tmp10 = navigation;
  const callback = editingRule.useCallback(() => {
    cancelEditingRule();
    const obj = GuildSettingsActionCreatorsDefault;
    obj.close();
  }, items);
  let obj2 = { applicationId, shouldFetch: null != applicationId, entryPoint: "automod", location: "GuildSettingsAutomodRule", onBeforeOpen: callback };
  const tmp11 = navigation(tmp3[12])(obj2);
  closure_12 = tmp11;
  const tmp2Result4 = tmp2(tmp3[13]);
  key = tmp2Result4.useIsUndeletableMentionSpamRule(guildId, triggerType);
  const DeveloperMode = tmp2(tmp3[14]).DeveloperMode;
  const setting = DeveloperMode.useSetting();
  const items1 = [rulesByTriggerType];
  memo = editingRule.useMemo(() => {
    const obj = AutomodRuleUtils;
    return obj.getRulesFromTriggerTypeMap(rulesByTriggerType);
  }, items1);
  ref = editingRule.useRef(null);
  const items2 = [errorMessage];
  const effect = editingRule.useEffect(() => {
    if (null != errorMessage) {
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0, animated: true });
      }
    }
  }, items2);
  const items3 = [cancelEditingRule];
  const effect1 = editingRule.useEffect(() => cancelEditingRule, items3);
  const tmp17 = removeRule(editingRule.useState(false), 2);
  closure_16 = tmp17[1];
  let tmp19 = null != editingRule;
  const first = tmp17[0];
  if (tmp19) {
    const tmp2Result5 = tmp2(tmp3[10]);
    tmp19 = !tmp2Result5.isBackendPersistedRule(editingRule);
  }
  closure_17 = tmp20;
  const tmp21 = updateRule;
  const items4 = [saveEditingRule, memo, updateRule, navigation];
  callback1 = obj3.useCallback(updateRule(function*(arg0, value) {
    if (c3 === 2) {
      c3 = 3;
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
      try {
        let closure_0;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp4;
            closure_0 = undefined;
            c2 = 1;
            c3 = 1;
            const obj4 = { value: saveEditingRule(memo), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_0 = value;
          if (null != closure_0) {
            closure_129_3(closure_0);
            if (closure_129_1.isFocused()) {
              closure_129_1.pop();
            }
          }
          c3 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp19) {
        c3 = 3;
        throw tmp19;
      }
    }
  }), items4);
  name = undefined;
  if (editingRule != null) {
    name = editingRule.name;
  }
  const items5 = [hasChanges, name];
  callback2 = obj3.useCallback(function() {
    let _Promise1;
    let ruleName;
    if (hasChanges) {
      const self = this;
      const self2 = this;
      _Promise1 = new _Promise((arg0) => {
        let intl;
        let intl2;
        let intl3;
        let obj2;
        let closure_0 = arg0;
        const obj = {
          key: "automod-unsaved-changes",
          title: intl.string(guildId(rulesByTriggerType[16]).t.kknTmH),
          content: intl2.format(guildId(rulesByTriggerType[16]).t["ff/gx7"], obj2),
          confirmText: intl3.string(guildId(rulesByTriggerType[16]).t["cY+Oob"]),
          onConfirm() {
            return closure_0(true);
          },
          onCloseCallback() {
            return closure_0(false);
          }
        };
        const showConfirmModal = guildId(rulesByTriggerType[15]).showConfirmModal;
        guildId(rulesByTriggerType[15]);
        intl = guildId(rulesByTriggerType[16]).intl;
        intl2 = guildId(rulesByTriggerType[16]).intl;
        obj2 = { ruleName };
        intl3 = guildId(rulesByTriggerType[16]).intl;
        showConfirmModal(obj);
      });
    } else {
      _Promise1 = _Promise.resolve(true);
    }
    return _Promise1;
  }, items5);
  const items6 = [navigation, isLoading, tmp20, callback1, callback2, name];
  const effect2 = obj3.useEffect(() => {
    let fn;
    let fn2;
    let onPress;
    let tmp = navigation;
    const setOptions = navigation.setOptions;
    const tmp2 = isLoading;
    if (tmp2) {
      fn = () => null;
    } else {
      const tmp3 = require;
      let obj = NavigatorHeader2;
      fn = obj.getHeaderConditionalBackButton(callback2);
    }
    const obj2 = {
      headerLeft: fn,
      headerRight: fn2,
      headerTitle() {
        let intl;
        let str = name;
        const NavigatorHeader = guildId(rulesByTriggerType[17]).NavigatorHeader;
        const tmp = saveEditingRule;
        if (name == null) {
          str = "";
        }
        const obj = { title: str, subtitle: intl.string(guildId(rulesByTriggerType[16]).t.uRelgx) };
        intl = tmp2(tmp3[16]).intl;
        return tmp(NavigatorHeader, obj);
      }
    };
    if (tmp2) {
      fn2 = () => saveEditingRule(guildId(rulesByTriggerType[17]).HeaderSubmittingIndicator, {});
    } else if (closure_17) {
      fn2 = () => {
        let intl;
        const obj = { onPress, text: intl.string(guildId(rulesByTriggerType[16]).t["R3BPH+"]) };
        const HeaderActionButton = guildId(rulesByTriggerType[18]).HeaderActionButton;
        intl = guildId(rulesByTriggerType[16]).intl;
        return saveEditingRule(HeaderActionButton, obj);
      };
    }
    setOptions(obj2);
  }, items6);
  let tmp34Result2 = null;
  if (null != editingRule) {
    tmp34Result2 = null;
    if (editingRule.triggerType === triggerType) {
      let obj4 = { ref, contentContainerStyle, children: tmp34(Stack, obj5) };
      const Form = tmp2(tmp3[19]).Form;
      obj5 = { style: tmp.stack, spacing: tmp10(tmp3[8]).space.PX_24, children: items7 };
      Stack = tmp2(tmp3[20]).Stack;
      let tmp36Result = null != errorMessage;
      const tmp35 = closure_12;
      if (tmp36Result) {
        const obj6 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityLiveRegion: "polite", children: errorMessage };
        tmp36Result = tmp36(tmp2(tmp3[21]).Text, obj6);
      }
      items7 = [tmp36Result, , , , , , , ];
      const tmp2Result6 = tmp2(tmp3[10]);
      const result = tmp2Result6.isRuleApplicationFilter(editingRule);
      let tmp36Result4 = !result;
      if (tmp36Result4) {
        const obj7 = {
          label: intl.string(tmp2(tmp3[16]).t.WVAHxF),
          placeholder: intl2.string(tmp2(tmp3[16]).t["5AO43K"]),
          maxLength: errorMessage,
          value: editingRule.name,
          onChange(name) {
                  const obj = { name };
                  const merged = Object.assign(editingRule);
                  const tmp2 = isLoading;
                  if (!tmp2) {
                    setEditingRule(obj, true);
                  }
                }
        };
        const TextInput = tmp2(tmp3[22]).TextInput;
        intl = tmp2(tmp3[16]).intl;
        intl2 = tmp2(tmp3[16]).intl;
        tmp36Result4 = tmp36(TextInput, obj7);
      }
      function handleChangeRule(id) {
        const tmp = isLoading;
        if (!tmp) {
          setEditingRule(id, true);
        }
      }
      items7[1] = tmp36Result4;
      const obj8 = {
        label: intl3.string(tmp2(tmp3[16]).t.WrleYK),
        value: editingRule.enabled,
        onValueChange(enabled) {
              const obj = { enabled };
              const merged = Object.assign(editingRule);
              const tmp2 = isLoading;
              if (!tmp2) {
                setEditingRule(obj, true);
              }
            },
        start: true,
        end: true
      };
      const TableSwitchRow = tmp2(tmp3[23]).TableSwitchRow;
      intl3 = tmp2(tmp3[16]).intl;
      items7[2] = saveEditingRule(TableSwitchRow, obj8);
      const obj9 = {
        rule: editingRule,
        onChangeRule: handleChangeRule,
        onValidityChange(arg0) {
              return closure_16(!arg0);
            }
      };
      items7[3] = saveEditingRule(tmp10(tmp3[24]), obj9);
      const obj10 = { rule: editingRule, onChangeRule: handleChangeRule };
      items7[4] = saveEditingRule(tmp10(tmp3[25]), obj10);
      const obj11 = { rule: editingRule, onChangeRule: handleChangeRule };
      items7[5] = saveEditingRule(tmp10(tmp3[26]), obj11);
      let tmp36Result5 = null;
      if (null != tmp11) {
        const obj12 = { hasIcons: true, children: saveEditingRule(TableRow, obj13) };
        const TableRowGroup = tmp2(tmp3[27]).TableRowGroup;
        obj13 = {
          icon: saveEditingRule(TableRowIcon, obj14),
          label: tmp11.label,
          trailing: saveEditingRule(tmp2(tmp3[31]).TableRowArrow, {}),
          onPress: tmp21(function*(arg0, value) {
                  if (c2 === 2) {
                    c2 = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp2 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      const obj2 = { value, done: true };
                      return obj2;
                    } else {
                      return { value: "JSON", done: null };
                    }
                  } else {
                    try {
                      c2 = 2;
                      if (0 === c1) {
                        if (arg0 === 1) {
                          c2 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c2 = 3;
                          const obj3 = { value, done: true };
                          return obj3;
                        } else {
                          let closure_0 = tmp3;
                          c1 = 1;
                          c2 = 1;
                          const obj4 = { value: callback2(), done: false };
                          return obj4;
                        }
                      } else if (arg0 === 1) {
                        c2 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c2 = 3;
                        const obj = { value, done: true };
                        return obj;
                      } else {
                        if (value) {
                          closure_128_12.onEdit();
                        }
                        c2 = 3;
                        return { value: "JSON", done: null };
                      }
                    } catch (tmp8) {
                      c2 = 3;
                      throw tmp8;
                    }
                  }
                })
        };
        TableRow = tmp2(tmp3[28]).TableRow;
        obj14 = { IconComponent: tmp2(tmp3[30]).MagicWandIcon };
        TableRowIcon = tmp2(tmp3[29]).TableRowIcon;
        tmp36Result5 = tmp36(TableRowGroup, obj12);
      }
      items7[6] = tmp36Result5;
      let tmp34Result = !tmp19;
      if (tmp34Result) {
        const TableRowGroup2 = tmp2(tmp3[27]).TableRowGroup;
        const obj15 = {
          variant: "danger",
          label: intl4.string(tmp2(tmp3[16]).t["92m/01"]),
          onPress: function handleDeleteRule() {
                  const tmp = editingRule;
                  if (null != editingRule) {
                    const id = tmp.id;
                    name = tmp.name;
                    const showConfirmModal = guildId(rulesByTriggerType[15]).showConfirmModal;
                    let obj2 = { key, title: null, content: null, confirmText: null, onConfirm: null };
                    const tmp24 = guildId(rulesByTriggerType[15]);
                    const intl5 = guildId(rulesByTriggerType[16]).intl;
                    const string = intl5.string;
                    const t = guildId(rulesByTriggerType[16]).t;
                    if (key) {
                      obj2.title = string(t.MmpqMC);
                      const intl3 = guildId(rulesByTriggerType[16]).intl;
                      obj2.content = intl3.string(guildId(rulesByTriggerType[16]).t.XMdBLw);
                      const intl4 = guildId(rulesByTriggerType[16]).intl;
                      let tmp18 = guildId;
                      obj2.confirmText = intl4.string(guildId(rulesByTriggerType[16]).t.BddRzS);
                      obj2.onConfirm = function onConfirm() {

                      };
                      showConfirmModal(obj2);
                    } else {
                      obj2.title = string(t.Hy8XgL);
                      const tmp3 = rulesByTriggerType;
                      let intl = guildId(rulesByTriggerType[16]).intl;
                      const tmp4 = guildId;
                      let obj = { ruleName: name };
                      obj2.content = intl.format(guildId(rulesByTriggerType[16]).t.hO7PgW, obj);
                      const intl2 = guildId(rulesByTriggerType[16]).intl;
                      obj2.confirmText = intl2.string(guildId(rulesByTriggerType[16]).t["cY+Oob"]);
                      let closure_0 = updateRule(function*(arg0, value) {
                        let obj3;
                        let v0;
                        if (c6 === 2) {
                          c6 = 3;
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
                          let c4;
                          try {
                            let closure_1;
                            c6 = 2;
                            if (0 === c5) {
                              if (arg0 === 1) {
                                c6 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c6 = 3;
                                const obj4 = { value, done: true };
                                return obj4;
                              } else {
                                let closure_2 = tmp;
                                closure_1 = tmp4;
                                c4 = 1;
                                c5 = 2;
                                c6 = 1;
                                const obj5 = { value: obj3.deleteAutomodRule(id, closure_0), done: false };
                                obj3 = closure_0(rulesByTriggerType[32]);
                                return obj5;
                              }
                            } else if (1 === c5) {
                              c4 = 0;
                              closure_0 = closure_3;
                              const presentError = closure_0(rulesByTriggerType[33]).presentError;
                              const self = this;
                              const self2 = this;
                              const tmp18 = closure_0(rulesByTriggerType[33]);
                              const aPIError = new closure_0(rulesByTriggerType[34]).APIError(closure_0);
                              const anyErrorMessage = aPIError.getAnyErrorMessage();
                              closure_0 = anyErrorMessage;
                              if (anyErrorMessage == null) {
                                const intl = closure_0(rulesByTriggerType[16]).intl;
                                closure_0 = intl.string(closure_0(rulesByTriggerType[16]).t.fEptJP);
                              }
                              presentError(closure_0);
                              throw closure_0;
                            } else if (arg0 === 1) {
                              c6 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c4 = 0;
                              c6 = 3;
                              const obj = { value, done: true };
                              return obj;
                            } else {
                              c4 = 0;
                              c4(closure_130_1, closure_0);
                              closure_1.pop();
                              c6 = 3;
                              return { value: "JSON", done: null };
                            }
                          } catch (tmp37) {
                            closure_3 = tmp37;
                            if (0 === c4) {
                              c6 = 3;
                              throw tmp37;
                            } else {
                              c5 = 1;
                            }
                          }
                        }
                      });
                      obj2.onConfirm = function onConfirm() {
                        return closure_0(...arguments);
                      };
                      showConfirmModal(obj2);
                    }
                  }
                },
          disabled: isLoading
        };
        const TableRow2 = tmp2(tmp3[28]).TableRow;
        intl4 = tmp2(tmp3[16]).intl;
        const items8 = [tmp36(TableRow2, obj15), ];
        let tmp36Result6 = setting;
        if (tmp36Result6) {
          const obj16 = {
            label: intl5.string(tmp2(tmp3[16]).t.F64hjn),
            onPress: function handleCopyRuleId() {
                      if (null != editingRule) {
                        const obj = ClipboardUtils;
                        obj.copy(tmp.id);
                        const obj2 = ToastUtils;
                        obj2.presentIdCopied();
                      }
                    }
          };
          const TableRow3 = tmp2(tmp3[28]).TableRow;
          intl5 = tmp2(tmp3[16]).intl;
          tmp36Result6 = tmp36(TableRow3, obj16);
        }
        const obj17 = { hasIcons: false, children: items8 };
        items8[1] = tmp36Result6;
        tmp34Result = tmp34(TableRowGroup2, obj17);
      }
      const obj18 = { children: items9 };
      items7[7] = tmp34Result;
      items9 = [tmp36(Form, obj4), tmp36(tmp2(tmp3[36]).NavScrim, {})];
      tmp34Result2 = tmp34(tmp35, obj18);
    }
  }
  return tmp34Result2;
};
