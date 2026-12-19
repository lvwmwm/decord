// Module ID: 10942
// Function ID: 10943
// Name: ConjureSettingsSheet
// Dependencies: [5, 32, 19, 17, 7936, 7946, 5453, 21, 4434, 5299, 575, 5736, 8950, 504, 10943, 10944, 11001, 11101, 11103, 11104, 11106, 11107, 11108, 2127, 11108, 5841, 1114, 7776, 7719, 11006, 7777, 5827, 7692, 5826, 11134, 11139, 11147, 11149, 11150, 6769, 9363, 11111, 9364, 2]
// Exports: openConjureProjectSettings

// Module 10942 (ConjureSettingsSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5736 */;
import askConjureToConnectAppDefault from "askConjureToConnectApp" /* 11104 */;
import openConjureProject from "openConjureProject" /* 11106 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 11108 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7946 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5453 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let c2, c3, onOpenSettings;

let c10;
let c9;
let closure_12;
let map1;
let tmp;
const openConjureHomeScreenDefault = tmp(11107);
function openLinkedAppSettings(projectId) {
  let obj3;
  obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(ConjureSettingsSheet_str);
  const obj2 = { content: authStore2(ConjureSettingsSheet, obj3, projectId), key: ConjureSettingsSheet_str };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj3 = { projectId, initialTab: "linked" };
  ActionSheetActionCreators;
  showActionSheet(obj2);
}
class ConjureSettingsSheet {
  constructor(projectId) {
    let A7dQd9;
    let BottomSheetTitleHeader;
    let closure_17;
    let closure_5;
    let conjureSetupTitleResult;
    let fields;
    let formatToPlainStringResult;
    let guildId;
    let initialTab;
    let intl2;
    let intl5;
    let isPreview;
    let items11;
    let items12;
    let items13;
    let note;
    let notifyAgent;
    let obj15;
    let obj8;
    let obj9;
    let onLayout;
    let onSaved;
    let ref;
    let scopeKeys;
    let tmp45Result;
    let tmp50;
    let tmp58;
    projectId = projectId.projectId;
    let onOpenChat = projectId.onOpenChat;
    let ref1;
    let stateFromStores;
    let stateFromStores1;
    react = undefined;
    let closure_6;
    let closure_7;
    let closure_8;
    let closure_9;
    let closure_10;
    let isScoped;
    let loaded;
    let closure_13;
    let memo;
    let closure_15;
    let found;
    onOpenSettings = undefined;
    let canSave;
    let tmp = onOpenChat;
    let tmp2 = ref1;
    ({ guildId, initialTab, scopeKeys, note, notifyAgent, onSaved, isPreview } = projectId);
    let tmp3 = onOpenChat(ref1[12])();
    const height = tmp3.height;
    let num = 0;
    ({ ref, onLayout } = tmp3);
    let tmp4 = found;
    if (undefined !== height) {
      num = height;
    }
    const tmp4Result = tmp4(num);
    obj = react;
    ref1 = react.useRef(null);
    let obj2 = projectId(tmp2[13]);
    let items = [isScoped];
    const items1 = [projectId];
    stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
    let obj3 = projectId(tmp2[13]);
    const items2 = [closure_8];
    const items3 = [projectId];
    stateFromStores1 = obj3.useStateFromStores(items2, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items3);
    let obj4 = projectId(tmp2[13]);
    const items4 = [closure_7];
    const items5 = [projectId];
    let tmp11 = null != stateFromStores;
    const stateFromStores2 = obj4.useStateFromStores(items4, () => "open" === ConjureConnectionStore.getConnState(projectId), items5);
    if (tmp11) {
      tmp11 = closure_10(stateFromStores);
    }
    react = tmp11;
    let tmp13 = null != stateFromStores;
    if (tmp13) {
      tmp13 = closure_9(stateFromStores);
    }
    closure_6 = tmp13;
    let tmp16 = stateFromStores;
    const tmpResult = tmp(tmp2[14]);
    if (stateFromStores == null) {
      tmp16 = null;
    }
    let live = tmpResult(tmp16);
    let guild_id;
    const tmpResult4 = tmp(tmp2[15]);
    if (stateFromStores != null) {
      guild_id = stateFromStores.guild_id;
    }
    if (guild_id == null) {
      guild_id = guildId;
    }
    let obj5 = { readOnly: !tmp11 };
    const tmpResult1Result = tmpResult4(projectId, guild_id, obj5);
    closure_7 = tmpResult1Result;
    const tmp20 = tmp(tmp2[16])({ projectId, scopeKeys, note, notifyAgent, onSaved, isPreview, inlineSaveErrorWhenScoped: false });
    closure_8 = tmp20;
    const tmp21 = tmp(tmp2[17])(projectId, tmp13);
    const tmp22 = tmp(tmp2[18])(projectId);
    let tmp23 = null != tmp22;
    closure_9 = tmp23;
    let tmp24 = tmp21.callers.length > 0 || tmp21.targets.length > 0;
    closure_10 = tmp24;
    isScoped = tmp20.isScoped;
    loaded = tmp20.loaded;
    if (loaded) {
      loaded = tmp20.valueCount > 0 || 0 === tmp20.secretCount;
    }
    closure_13 = tmp26;
    const items6 = [tmp13, tmp23, tmp24, stateFromStores1, tmp11, loaded, tmp26];
    memo = obj.useMemo(() => {
      const items = [];
      const tmp2 = closure_5 || closure_6;
      if (tmp2) {
        items.push("project");
      }
      const tmp4 = loaded;
      if (tmp4) {
        items.push("app");
      }
      const tmp6 = closure_13;
      if (tmp6) {
        items.push("secrets");
      }
      const tmp8 = closure_9;
      if (tmp8) {
        items.push("permissions");
      }
      const tmp10 = stateFromStores1;
      if (tmp10) {
        items.push("model");
      }
      const tmp13 = closure_6 || closure_10;
      if (tmp13) {
        items.push("linked");
      }
      if (closure_6) {
        items.push("database");
      }
      if (closure_5) {
        items.push("experimental");
      }
      return items;
    }, items6);
    const items7 = [onOpenChat, , ];
    let guild_id1;
    const useCallback = obj.useCallback;
    if (stateFromStores != null) {
      guild_id1 = stateFromStores.guild_id;
    }
    items7[1] = guild_id1;
    items7[2] = projectId;
    const items8 = [projectId];
    const callback = useCallback(() => {
      askConjureToConnectAppDefault(projectId);
      const current = ref1.current;
      if (current != null) {
        current.closeActionSheet();
      }
      if (null != onOpenChat) {
        onOpenChat();
      } else {
        let guild_id;
        if (stateFromStores != null) {
          guild_id = tmp6.guild_id;
        }
        if (null != guild_id) {
          obj = openConjureProject;
          obj.openConjureProject(stateFromStores.guild_id, projectId);
        } else {
          openConjureHomeScreenDefault(projectId);
        }
      }
    }, items7);
    const callback1 = obj.useCallback(() => {
      obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjureSettingsSheet_str);
      const openLazy = ActionSheetActionCreatorsDefault.openLazy;
      ActionSheetActionCreatorsDefault;
      const obj2 = { projectId, initialTab: "database" };
      const tmp3 = asyncRequire(11108, dependencyMap.paths);
      openLazy(tmp3, ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, obj2);
    }, items8);
    const tmp30 = stateFromStores1(obj.useState(null), 2);
    const tmp31 = tmp30[1];
    closure_15 = tmp31;
    const items9 = [tmp30[0], initialTab];
    found = items9.find((item) => {
      const hasItem = null != item && memo.includes(item);
      return hasItem;
    });
    if (found == null) {
      found = memo[0];
    }
    onOpenSettings = tmp33;
    let hasItem = tmp11 || isScoped;
    if (!hasItem) {
      let str = "app";
      hasItem = memo.includes("app");
    }
    if (!hasItem) {
      let str2 = "secrets";
      hasItem = memo.includes("secrets");
    }
    canSave = tmp20.canSave;
    if (!canSave) {
      canSave = !isScoped && tmp11 && tmpResult1Result.canSave;
      const tmp35 = !isScoped && tmp11 && tmpResult1Result.canSave;
    }
    const items10 = [tmp20, canSave, tmp11, tmpResult1Result, tmp33, isScoped, found, memo];
    const callback2 = obj.useCallback(stateFromStores(function*(arg0, value) {
      let closure_1;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let closure_0;
          let closure_2;
          let closure_3;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = undefined;
              onOpenChat = undefined;
              closure_2 = undefined;
              closure_3 = undefined;
              const tmp46 = canSave;
              if (tmp46) {
                const tmp19 = closure_17;
                if (!tmp19) {
                  let validateResult = null;
                  if (canSave.canSave) {
                    validateResult = null;
                    if (!isScoped) {
                      validateResult = obj2.validate();
                    }
                  }
                  if (null == validateResult) {
                    let submitResult = null;
                    if (!isScoped) {
                      submitResult = null;
                      if (closure_5) {
                        submitResult = closure_7.submit();
                      }
                    }
                    const items = [submitResult, canSave.submit()];
                    c2 = 1;
                    c3 = 1;
                    const obj5 = { value: all(items), done: false };
                    return obj5;
                  } else {
                    const tmp23 = isScoped;
                    if (!tmp23) {
                      let str2 = "app";
                      const tmp24 = closure_15;
                      if ("secretFields" === validateResult) {
                        str2 = "secrets";
                      }
                      tmp24(str2);
                    }
                  }
                }
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_0 = value;
            onOpenChat = stateFromStores1(closure_0, 2);
            closure_2 = onOpenChat[0];
            closure_3 = onOpenChat[1];
            if (null == closure_2) {
              const tmp6 = closure_3;
              if (tmp6) {
                const current = closure_129_2.current;
                if (current != null) {
                  current.closeActionSheet();
                }
              }
            }
            if (null != closure_2) {
              closure_129_15(closure_2);
            } else {
              let str = "secrets";
              if ("secrets" !== closure_129_16) {
                const tmp43 = closure_129_15;
                if (closure_129_14.includes("app")) {
                  str = "app";
                }
                tmp43(str);
              }
            }
          }
          c3 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp31) {
          c3 = 3;
          throw tmp31;
        }
      }
    }), items10);
    const Button = tmp7(tmp2[25]).Button;
    const intl = tmp7(tmp2[26]).intl;
    const string = intl.string;
    if (isScoped) {
      A7dQd9 = tmp(tmp2[8]).A7dQd9;
    } else {
      A7dQd9 = tmp7(tmp2[26]).t["R3BPH+"];
    }
    const obj6 = { text: string(A7dQd9), variant: "primary", loading: tmp11 && tmpResult1Result.saving || tmp20.saving, disabled: !canSave, onPress: callback2 };
    const tmp37Result = loaded(Button, obj6);
    const obj7 = { ref: ref1, startExpanded: true, keyboardShouldPersistTaps: "always", dismissAccessibilityLabel: intl2.string(tmp(tmp2[8]).bA4VU5), header: loaded(BottomSheetTitleHeader, obj8), footer: tmp45Result, children: closure_13(tmp50, obj15) };
    const ActionSheet = tmp7(tmp2[27]).ActionSheet;
    intl2 = tmp7(tmp2[26]).intl;
    BottomSheetTitleHeader = tmp7(tmp2[28]).BottomSheetTitleHeader;
    if (isScoped) {
      let name;
      const conjureSetupTitle = tmp7(tmp2[29]).conjureSetupTitle;
      projectId(tmp2[29]);
      if (stateFromStores != null) {
        name = stateFromStores.name;
      }
      conjureSetupTitleResult = conjureSetupTitle(name);
    } else {
      const intl3 = tmp7(tmp2[26]).intl;
      conjureSetupTitleResult = intl3.string(tmp(tmp2[8]).I2XSKe);
    }
    obj8 = { title: conjureSetupTitleResult, subtitle: formatToPlainStringResult, trailing: loaded(projectId(tmp2[30]).ActionSheetCloseButton, obj9) };
    formatToPlainStringResult = undefined;
    if (null != tmp20.progress) {
      const intl4 = tmp7(tmp2[26]).intl;
      formatToPlainStringResult = intl4.formatToPlainString(tmp(tmp2[8]).hoevP8, tmp20.progress);
    }
    tmp45Result = undefined;
    obj9 = {
      onPress() {
        const current = ref1.current;
        let closeActionSheetResult;
        if (current != null) {
          closeActionSheetResult = current.closeActionSheet();
        }
        return closeActionSheetResult;
      }
    };
    if (isScoped) {
      let tmp37Result9 = null;
      let tmp46 = closure_6;
      const obj10 = { style: tmp4Result.footer, ref, onLayout, children: items11 };
      const tmp45 = closure_13;
      if (null != tmp20.saveError) {
        const obj11 = { variant: "body-xs/normal", color: "text-feedback-critical", accessibilityLiveRegion: "polite", children: tmp20.saveError };
        tmp37Result9 = tmp37(tmp7(tmp2[31]).Text, obj11);
      }
      items11 = [tmp37Result9, , ];
      let tmp37Result10 = null;
      if (null != tmp20.status) {
        let str3 = "text-muted";
        const Text = tmp7(tmp2[31]).Text;
        if (tmp20.statusIsError) {
          str3 = "text-feedback-critical";
        }
        ({ status: obj12.accessibilityLabel, status: obj12.children } = tmp20);
        const obj13 = { variant: "body-xs/normal", color: str3, lineClamp: projectId(tmp2[29]).SETUP_STATUS_MAX_LINES, accessibilityLabel: null, accessibilityLiveRegion: "polite", children: null };
        tmp37Result10 = tmp37(Text, obj13);
      }
      items11[1] = tmp37Result10;
      const obj14 = { bottom: true, children: tmp37Result };
      items11[2] = loaded(projectId(tmp2[32]).SafeAreaPaddingView, obj14);
      tmp45Result = tmp45(tmp46, obj10);
    }
    let tmp37Result11 = null;
    obj15 = { style: tmp4Result.container, children: items12 };
    tmp50 = closure_6;
    if (!isScoped) {
      tmp37Result11 = null;
      if (memo.length > 1) {
        tmp37Result11 = null;
        if (null != found) {
          const obj16 = { tabs: memo, selected: found, onSelect: tmp31 };
          tmp37Result11 = tmp37(SettingsTabStrip, obj16, memo.join(","));
        }
      }
    }
    items12 = [tmp37Result11, , , , , , , , , , ];
    if (isScoped) {
      fields = tmp20.fields;
    } else {
      fields = null;
    }
    items12[1] = fields;
    let tmp49Result = null;
    if (!isScoped) {
      tmp49Result = null;
      if ("project" === found) {
        const obj17 = { spacing: tmp(tmp2[10]).space.PX_24, children: items13 };
        const Stack = tmp7(tmp2[33]).Stack;
        items13 = [tmpResult1Result.fields, ];
        const obj18 = { projectId, canEdit: tmp13 };
        items13[1] = loaded(tmp(tmp2[34]), obj18, projectId);
        tmp49Result = tmp49(Stack, obj17);
      }
    }
    items12[2] = tmp49Result;
    let tmp37Result12 = null;
    if (!isScoped) {
      tmp37Result12 = null;
      if ("linked" === found) {
        const obj19 = { linkedApps: tmp21, onOpenSettings, onConnectApp: tmp58 };
        tmp58 = undefined;
        const tmpResult5 = tmp(tmp2[35]);
        if (tmp13) {
          tmp58 = callback;
        }
        tmp37Result12 = tmp37(tmpResult5, obj19);
      }
    }
    items12[3] = tmp37Result12;
    let tmp37Result13 = null;
    if (!isScoped) {
      tmp37Result13 = null;
      if ("database" === found) {
        const obj20 = {
          projectId,
          hasPreview: tmp21.hasPreview,
          isLive: live,
          hasConnectedApps: tmp24,
          onManageBackups: callback1,
          onOpenConnectedApps() {
                return closure_15("linked");
              }
        };
        const tmpResult6 = tmp(tmp2[36]);
        if (!live) {
          live = tmp21.live;
        }
        tmp37Result13 = tmp37(tmpResult6, obj20);
      }
    }
    items12[4] = tmp37Result13;
    let experimentalFields = null;
    if (!isScoped) {
      experimentalFields = null;
      if ("experimental" === found) {
        experimentalFields = tmpResult1Result.experimentalFields;
      }
    }
    items12[5] = experimentalFields;
    let secretFields = null;
    if (!isScoped) {
      secretFields = null;
      if ("secrets" === found) {
        secretFields = tmp20.secretFields;
      }
    }
    items12[6] = secretFields;
    let tmp37Result14 = null;
    if (!isScoped) {
      tmp37Result14 = null;
      if ("permissions" === found) {
        tmp37Result14 = null;
        if (null != tmp22) {
          const obj21 = { permissions: tmp22 };
          tmp37Result14 = tmp37(tmp(tmp2[37]), obj21);
        }
      }
    }
    items12[7] = tmp37Result14;
    let tmp37Result15 = null;
    if (!isScoped) {
      tmp37Result15 = null;
      if ("model" === found) {
        const obj22 = { projectId };
        tmp37Result15 = tmp37(tmp7(tmp2[38]).ConjureModelSettingsContent, obj22);
      }
    }
    items12[8] = tmp37Result15;
    let tmp65 = null;
    if (!isScoped) {
      tmp65 = null;
      if (null == found) {
        let tmp37Result16;
        if (stateFromStores2) {
          const obj40 = { variant: "body-sm/normal", color: "text-muted", children: intl5.string(tmp(tmp2[8]).lJJayk) };
          const Text2 = tmp7(tmp2[31]).Text;
          intl5 = tmp7(tmp2[26]).intl;
          tmp37Result16 = tmp37(Text2, obj40);
        } else {
          tmp37Result16 = tmp37(tmp7(tmp2[39]).ActivityIndicator, {});
        }
        tmp65 = tmp37Result16;
      }
    }
    items12[9] = tmp65;
    let tmp67 = null;
    if (!isScoped) {
      tmp67 = null;
      if (hasItem) {
        if ("linked" !== found) {
          tmp67 = tmp37Result;
        }
        tmp67 = null;
      }
    }
    items12[10] = tmp67;
    return loaded(ActionSheet, obj7);
  }
}
function SettingsTabStrip(tabs) {
  let onLayout;
  let ref;
  let selected;
  let tmp9Result;
  tabs = tabs.tabs;
  ({ selected, onSelect: importDefault } = tabs);
  let index;
  let setActiveIndex;
  const tmp = index;
  const tmp2 = require("useMeasuredLayout")();
  const width = tmp2.width;
  let num = 0;
  ({ ref, onLayout } = tmp2);
  if (undefined !== width) {
    num = width;
  }
  const items = [tabs];
  const memo = react.useMemo(() => tabs.map((id) => {
    let intl;
    obj = { id, label: intl.string(closure_1_15[id]), page: null };
    intl = tabs(index[26]).intl;
    return obj;
  }), items);
  const tmp5 = tabs(tmp[40]);
  obj = {
    items: memo,
    pageWidth: num,
    defaultIndex: Math.max(0, tabs.indexOf(selected)),
    onSetActiveIndex(arg0) {
      if (null != tabs[arg0]) {
        importDefault(tabs[arg0]);
      }
    }
  };
  const useSegmentedControlState = tmp5.useSegmentedControlState;
  const segmentedControlState = useSegmentedControlState(obj);
  index = tabs.indexOf(selected);
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items1 = [index, setActiveIndex];
  const effect = react.useEffect(() => {
    if (index >= 0) {
      setActiveIndex(tmp, false);
    }
  }, items1);
  const obj2 = { ref, onLayout, children: tmp9Result };
  const tmp10 = View;
  if (tabs.length > 3) {
    const obj3 = { state: segmentedControlState };
    tmp9Result = tmp9(tmp4(tmp[41]).Tabs, obj3);
  } else {
    const obj4 = { state: segmentedControlState };
    tmp9Result = tmp9(tmp4(tmp[42]).SegmentedControl, obj4);
  }
  return closure_12(tmp10, obj2);
}
let react = react_mod;
const View = react_native.View;
let ConjureProjectStore = ConjureProjectStore_mod;
({ canPublishProject: c9, isProjectOwner: c10 } = ConjureProjectStore);
ConjureProjectStore = ConjureProjectStore_mod;
({ jsx: closure_12, jsxs: map1 } = Fragment);
const ConjureSettingsSheet_str = "ConjureSettingsSheet";
let obj = { project: _modDef4434.W0eQfN, app: _modDef4434.lFaJYF, secrets: _modDef4434.vDpCPU, permissions: _modDef4434.mfJiDj, model: _modDef4434.Rs3qc9, linked: _modDef4434.fBEHdq, database: _modDef4434["8sBs86"], experimental: _modDef4434["0Pe9uw"] };
let closure_16 = createStyles.createStyles((paddingBottom) => {
  obj = { container: { gap: nativeDefault.space.PX_16, paddingBottom }, footer: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 } };
  ({ gap: nativeDefault.space.PX_16, paddingBottom });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureSettingsSheet.tsx");

export default ConjureSettingsSheet;
export const CONJURE_SETTINGS_SHEET_KEY = "ConjureSettingsSheet";
export function openConjureProjectSettings(id, guildId, openChat) {
  let obj2;
  obj = { key: ConjureSettingsSheet_str, content: authStore2(ConjureSettingsSheet, obj2) };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj2 = { projectId: id, guildId, isPreview: true, onOpenChat: openChat };
  ActionSheetActionCreators;
  showActionSheet(obj);
}
