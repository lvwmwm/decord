// Module ID: 19663
// Function ID: 19664
// Name: ConjureClarificationEntityPicker
// Dependencies: [19, 5230, 5163, 5231, 21, 19414, 7015, 6924, 19492, 6775, 5736, 11213, 19509, 19664, 11045, 19665, 504, 7804, 10940, 1114, 4434, 11140, 2]
// Exports: default

// Module 19663 (ConjureClarificationEntityPicker)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5736 */;
import TableRow2 from "TableRow" /* 6924 */;
import TableRowGroup2 from "TableRowGroup" /* 7015 */;
import ConjureUtils from "ConjureUtils" /* 7804 */;
import ChannelPickerActionSheetDefault from "ChannelPickerActionSheet" /* 10940 */;
import ConjureGuildPickerSheetDefault from "ConjureGuildPickerSheet" /* 11140 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 11213 */;
import ConjureClarification from "ConjureClarification" /* 19492 */;
import useConjureProjectPickerOptionsDefault from "useConjureProjectPickerOptions" /* 19509 */;
import react from "react" /* 19 */;
import GuildChannelStore from "GuildChannelStore" /* 5230 */;
import GuildStore from "GuildStore" /* 5163 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let id, importDefault;

function ServerPicker(onChange) {
  let disabled;
  let fallback;
  let value;
  ({ question: require, value } = onChange);
  importDefault = value;
  onChange = onChange.onChange;
  let found;
  const tmp = require;
  let tmp2 = onChange;
  ({ disabled, fallback } = onChange);
  let obj = require("useConjureProjects");
  const conjureEligibleGuilds = obj.useConjureEligibleGuilds("ConjureClarificationEntityPicker");
  if (0 === conjureEligibleGuilds.length) {
    return fallback;
  } else {
    found = conjureEligibleGuilds.find((id) => {
      const first = importDefault[0];
      let id1;
      id = id.id;
      if (first != null) {
        id1 = first.id;
      }
      return id === id1;
    });
    const TableRowGroup = tmp(tmp2[6]).TableRowGroup;
    let first = value[0];
    let name;
    const TableRow = tmp(tmp2[7]).TableRow;
    if (first != null) {
      name = first.name;
    }
    if (name == null) {
      const tmpResult = tmp(tmp2[8]);
      name = tmpResult.clarificationPickerPlaceholder("server", false);
    }
    let tmp8Result;
    if (null != found) {
      const obj4 = { guild: found, size: tmp(tmp2[9]).GuildIconSizes.SMALL_32 };
      const tmp6 = require("GuildIcon");
      tmp8Result = tmp8(tmp6, obj4);
    }
    return <TableRowGroup hasIcons={null != found}>{null}</TableRowGroup>;
  }
}
function ProjectPicker(arg0) {
  let disabled;
  let fallback;
  let projectId;
  let value;
  ({ question: require, value } = arg0);
  importDefault = value;
  ({ onChange: dependencyMap, fallback } = arg0);
  ({ projectId, disabled } = arg0);
  const projects = useConjureProjectPickerOptionsDefault(projectId);
  if (0 !== projects.length) {
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    const first = value[0];
    let name;
    const TableRow = TableRow2.TableRow;
    const tmp4 = require;
    if (first != null) {
      name = first.name;
    }
    if (name == null) {
      const tmp4Result = tmp4(19492);
      name = tmp4Result.clarificationPickerPlaceholder("project", false);
    }
    let obj = { hasIcons: false, children: null };
    const obj2 = {
      label: name,
      arrow: true,
      disabled,
      onPress: function openSheet() {
          let obj = { content: null, key: ConjureClarificationPickerSheet, stackingBehavior: "stack" };
          const showActionSheet = ActionSheetActionCreators.showActionSheet;
          ActionSheetActionCreators;
          showActionSheet(obj);
        }
    };
    fallback = tmp3(TableRowGroup, obj);
  }
  return fallback;
}
function GuildEntityPicker(value) {
  let closure_6;
  let disabled;
  let obj5;
  let onChange;
  let projectId;
  let question;
  ({ projectId, question } = value);
  value = value.value;
  importDefault = value;
  ({ disabled, onChange } = value);
  jsx = undefined;
  let tmp = question;
  const tmp2 = onChange;
  const fallback = value.fallback;
  let obj = question(onChange[14]);
  const conjureSettingsGuildId = obj.useConjureSettingsGuildId(projectId, true);
  const tmp4 = require("useConjureSafetyAlertsChannelPick")({ projectId, guildId: conjureSettingsGuildId, question, value, disabled, onChange });
  const input = question.input;
  const obj2 = question(onChange[16]);
  let items = [conjureSettingsGuildId];
  const items1 = [conjureSettingsGuildId, input];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let channels = null;
    if (null != conjureSettingsGuildId) {
      channels = null;
      if ("channel" === input) {
        channels = GuildChannelStore.getChannels(tmp);
      }
    }
    return channels;
  }, items1);
  let obj3 = question(onChange[16]);
  const items2 = [stateFromStores];
  const items3 = [conjureSettingsGuildId, input, question.channel_filter];
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    let num = 0;
    if (null != conjureSettingsGuildId) {
      num = 0;
      if ("channel" === input) {
        num = 0;
        if ("category" === question.channel_filter) {
          num = PermissionStore.getGuildVersion(tmp);
        }
      }
    }
    return num;
  }, items3);
  if (null != conjureSettingsGuildId) {
    if (null != input) {
      if ("project" !== input) {
        if ("server" !== input) {
          let joined;
          jsx = tmp7;
          const TableRowGroup = tmp(tmp2[6]).TableRowGroup;
          let num = 0;
          const TableRow = tmp(tmp2[7]).TableRow;
          if (value.length > 0) {
            const mapped = value.map((name) => name.name);
            joined = mapped.join(", ");
          } else {
            const tmpResult = tmp(tmp2[8]);
            joined = tmpResult.clarificationPickerPlaceholder(input, tmp7, question.channel_filter);
          }
          let obj4 = { hasIcons: false, children: jsx(TableRow, obj5) };
          obj5 = {
            label: joined,
            arrow: true,
            disabled,
            onPress: function openSheet() {
                      let found;
                      let num;
                      let obj5;
                      let string;
                      let v6wd6aa;
                      let tmp = conjureSettingsGuildId;
                      if (null != conjureSettingsGuildId) {
                        if (null != input) {
                          if ("project" !== input) {
                            if ("server" !== input) {
                              if ("channel" === input) {
                                const tmp28 = closure_6;
                                if (!tmp28) {
                                  if (null != stateFromStores) {
                                    const obj4 = ConjureUtils;
                                    const result = obj4.conjureSettingChannels(tmp2, question.channel_filter);
                                    const showActionSheet2 = ActionSheetActionCreators.showActionSheet;
                                    const obj3 = {
                                      header: obj5,
                                      guild: GuildStore.getGuild(tmp),
                                      channels: result,
                                      selectedChannel: found,
                                      noChannelOptionLabel: string(v6wd6aa),
                                      onSelect(stateFromStores1) {
                                                      let items;
                                                      const tmp = closure_1_2;
                                                      if (null == stateFromStores1) {
                                                        items = [];
                                                      } else {
                                                        const obj = question(onChange[8]);
                                                        items = obj.clarificationChannelEntities(stateFromStores1, closure_1_1);
                                                      }
                                                      return tmp(items, conjureSettingsGuildId);
                                                    }
                                    };
                                    obj5 = { title: question.question };
                                    ActionSheetActionCreators;
                                    const tmp38 = ChannelPickerActionSheetDefault;
                                    found = result.find((id) => {
                                      const first = closure_1_1[0];
                                      let id1;
                                      id = id.id;
                                      if (first != null) {
                                        id1 = first.id;
                                      }
                                      return id === id1;
                                    });
                                    const tmp31 = question;
                                    const tmp35 = jsx;
                                    if (found == null) {
                                      found = null;
                                    }
                                    const intl = intl2.intl;
                                    string = intl.string;
                                    if ("category" === tmp31.channel_filter) {
                                      v6wd6aa = _modDef4434["6wd6aa"];
                                    } else {
                                      v6wd6aa = _modDef4434["jtBVV+"];
                                    }
                                    let obj = { content: tmp35(tmp38, obj3), key: ConjureClarificationPickerSheet, stackingBehavior: "stack" };
                                    showActionSheet2(obj);
                                  }
                                }
                              }
                              const showActionSheet = ActionSheetActionCreators.showActionSheet;
                              ({ channel_filter: obj2.channelFilter, question: obj2.title } = question);
                              const obj6 = {
                                guildId: tmp,
                                type: input,
                                channelFilter: null,
                                title: null,
                                maxPicks: num,
                                selected: importDefault.map((id) => ({ id: id.id, label: id.name })),
                                onSubmit(arr) {
                                          let closure_0 = arr;
                                          const obj = question(onChange[8]);
                                          return closure_1_2(obj.clarificationEntities(input, arr.map((id) => id.id), (arg0) => {
                                            closure_0 = arg0;
                                            const found = closure_0.find((id) => id.id === closure_0);
                                            let label;
                                            if (found != null) {
                                              label = found.label;
                                            }
                                            return label;
                                          }, closure_1_1), conjureSettingsGuildId);
                                        }
                              };
                              num = 1;
                              ActionSheetActionCreators;
                              const tmp16 = jsx;
                              const tmp19 = ConjureGuildPickerSheetDefault;
                              if (closure_6) {
                                num = ConjureClarification.MAX_CLARIFICATION_ENTITY_PICKS;
                              }
                              const obj10 = { content: tmp16(tmp19, obj6), key: ConjureClarificationPickerSheet, stackingBehavior: "stack" };
                              showActionSheet(obj10);
                            }
                          }
                        }
                      }
                    }
          };
          return jsx(TableRowGroup, obj4);
        }
      }
    }
  }
  return fallback;
}
let jsx = Fragment.jsx;
const ConjureClarificationPickerSheet = "ConjureClarificationPickerSheet";
let result = size.fileFinishedImporting("modules/conjure/clarification/native/ConjureClarificationEntityPicker.tsx");

export default function ConjureClarificationEntityPicker(question) {
  const input = question.question.input;
  if ("project" === input) {
    const merged = Object.assign(question);
    return <ProjectPicker />;
  } else if ("server" === input) {
    const merged1 = Object.assign(question);
    return <ServerPicker />;
  } else {
    const merged2 = Object.assign(question);
    return <GuildEntityPicker key={arg0.question.id} />;
  }
};
