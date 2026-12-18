// Module ID: 19133
// Function ID: 19134
// Name: ConjureSettingsSheet
// Dependencies: [5, 32, 19, 17, 7863, 7873, 5423, 21, 4381, 5244, 575, 5671, 8878, 504, 19134, 19146, 19179, 19181, 19182, 19183, 2125, 19183, 5776, 1113, 7709, 7652, 19151, 7710, 5762, 7625, 5761, 19202, 19205, 19207, 19208, 19209, 6702, 9286, 13652, 9287, 2]

// Module 19133 (ConjureSettingsSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import askConjureToConnectAppDefault from "askConjureToConnectApp" /* 19182 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 19183 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7863 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7873 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5423 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let c2, c3, closure_3;

let c10;
let c9;
let closure_12;
let map1;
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
    let closure_4;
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
    let obj14;
    let obj8;
    let obj9;
    let onLayout;
    let onSaved;
    let ref;
    let scopeKeys;
    let tmp42Result;
    let tmp46;
    let tmp54;
    projectId = projectId.projectId;
    let ref1;
    let stateFromStores1;
    _asyncToGenerator = undefined;
    _slicedToArray = undefined;
    react = undefined;
    let closure_6;
    let closure_7;
    let closure_8;
    let isScoped;
    let loaded;
    let closure_11;
    let memo;
    let closure_13;
    let found;
    let closure_15;
    let canSave;
    const tmp = ref1;
    let tmp2 = stateFromStores1;
    ({ guildId, initialTab, scopeKeys, note, notifyAgent, onSaved, isPreview } = projectId);
    let tmp3 = ref1(stateFromStores1[12])();
    const height = tmp3.height;
    let num = 0;
    ({ ref, onLayout } = tmp3);
    let tmp4 = canSave;
    if (undefined !== height) {
      num = height;
    }
    const tmp4Result = tmp4(num);
    obj = react;
    ref1 = react.useRef(null);
    let obj2 = projectId(tmp2[13]);
    let items = [closure_11];
    const items1 = [projectId];
    const stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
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
      tmp11 = loaded(stateFromStores);
    }
    _asyncToGenerator = tmp11;
    let tmp13 = null != stateFromStores;
    if (tmp13) {
      tmp13 = isScoped(stateFromStores);
    }
    _slicedToArray = tmp13;
    let guild_id;
    const tmpResult = tmp(tmp2[14]);
    if (stateFromStores != null) {
      guild_id = stateFromStores.guild_id;
    }
    if (guild_id == null) {
      guild_id = guildId;
    }
    let obj5 = { readOnly: !tmp11 };
    const tmpResultResult = tmpResult(projectId, guild_id, obj5);
    react = tmpResultResult;
    const tmp18 = tmp(tmp2[15])({ projectId, scopeKeys, note, notifyAgent, onSaved, isPreview });
    closure_6 = tmp18;
    let tmp19 = tmp(tmp2[16])(projectId, tmp13);
    const tmp20 = tmp(tmp2[17])(projectId);
    closure_7 = tmp21;
    closure_8 = tmp22;
    isScoped = tmp18.isScoped;
    loaded = tmp18.loaded;
    if (loaded) {
      let tmp23 = tmp18.valueCount > 0 || 0 === tmp18.secretCount;
      loaded = tmp23;
    }
    let tmp24 = tmp18.secretCount > 0;
    closure_11 = tmp24;
    const items6 = [tmp13, null != tmp20, tmp22, stateFromStores1, tmp11, loaded, tmp24];
    memo = obj.useMemo(() => {
      const items = [];
      const tmp2 = closure_3 || closure_4;
      if (tmp2) {
        items.push("project");
      }
      const tmp4 = loaded;
      if (tmp4) {
        items.push("app");
      }
      const tmp6 = closure_11;
      if (tmp6) {
        items.push("secrets");
      }
      const tmp8 = closure_7;
      if (tmp8) {
        items.push("permissions");
      }
      const tmp10 = stateFromStores1;
      if (tmp10) {
        items.push("model");
      }
      const tmp13 = closure_4 || closure_8;
      if (tmp13) {
        items.push("linked");
      }
      if (closure_4) {
        items.push("database");
      }
      if (closure_3) {
        items.push("experimental");
      }
      return items;
    }, items6);
    const items7 = [projectId];
    const items8 = [projectId];
    const callback = obj.useCallback(() => {
      askConjureToConnectAppDefault(projectId);
      const current = ref1.current;
      if (current != null) {
        current.closeActionSheet();
      }
    }, items7);
    const callback1 = obj.useCallback(() => {
      obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjureSettingsSheet_str);
      const openLazy = ActionSheetActionCreatorsDefault.openLazy;
      ActionSheetActionCreatorsDefault;
      const obj2 = { projectId, initialTab: "database" };
      const tmp3 = asyncRequire(19183, dependencyMap.paths);
      openLazy(tmp3, ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, obj2);
    }, items8);
    const tmp27 = _slicedToArray(obj.useState(null), 2);
    closure_13 = tmp28;
    const items9 = [tmp27[0], initialTab];
    found = items9.find((item) => {
      const hasItem = null != item && memo.includes(item);
      return hasItem;
    });
    if (found == null) {
      found = memo[0];
    }
    closure_15 = tmp30;
    let hasItem = tmp11 || isScoped;
    if (!hasItem) {
      let str = "app";
      hasItem = memo.includes("app");
    }
    if (!hasItem) {
      let str2 = "secrets";
      hasItem = memo.includes("secrets");
    }
    canSave = tmp18.canSave;
    if (!canSave) {
      canSave = !isScoped && tmp11 && tmpResultResult.canSave;
      const tmp32 = !isScoped && tmp11 && tmpResultResult.canSave;
    }
    const items10 = [tmp18, canSave, tmp11, tmpResultResult, tmp30, isScoped, found, memo];
    const callback2 = obj.useCallback(_asyncToGenerator(async (arg0, value) => {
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
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          let closure_0;
          let closure_2;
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
              ref1 = undefined;
              closure_2 = undefined;
              closure_3 = undefined;
              const tmp46 = canSave;
              if (tmp46) {
                const tmp19 = closure_15;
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
                      if (closure_3) {
                        submitResult = closure_5.submit();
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
                      const tmp24 = closure_13;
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
            ref1 = closure_1_4(closure_0, 2);
            closure_2 = ref1[0];
            closure_3 = ref1[1];
            if (null == closure_2) {
              const tmp6 = closure_3;
              if (tmp6) {
                const current = closure_129_1.current;
                if (current != null) {
                  current.closeActionSheet();
                }
              }
            }
            if (null != closure_2) {
              closure_129_13(closure_2);
            } else {
              let str = "secrets";
              if ("secrets" !== closure_129_14) {
                const tmp43 = closure_129_13;
                if (closure_129_12.includes("app")) {
                  str = "app";
                }
                tmp43(str);
              }
            }
          }
          c3 = 3;
          return { value: "JSON", done: "JSON" };
        } catch (tmp31) {
          c3 = 3;
          throw tmp31;
        }
      }
    }), items10);
    const Button = tmp7(tmp2[22]).Button;
    const intl = tmp7(tmp2[23]).intl;
    const string = intl.string;
    if (isScoped) {
      A7dQd9 = tmp(tmp2[8]).A7dQd9;
    } else {
      A7dQd9 = tmp7(tmp2[23]).t["R3BPH+"];
    }
    const obj6 = { text: string(A7dQd9), variant: "primary", loading: tmp11 && tmpResultResult.saving || tmp18.saving, disabled: !canSave, onPress: callback2 };
    const tmp34Result = memo(Button, obj6);
    const obj7 = { ref: ref1, startExpanded: true, keyboardShouldPersistTaps: "always", dismissAccessibilityLabel: intl2.string(tmp(tmp2[8]).bA4VU5), header: memo(BottomSheetTitleHeader, obj8), footer: tmp42Result, children: closure_13(tmp46, obj14) };
    const ActionSheet = tmp7(tmp2[24]).ActionSheet;
    intl2 = tmp7(tmp2[23]).intl;
    BottomSheetTitleHeader = tmp7(tmp2[25]).BottomSheetTitleHeader;
    if (isScoped) {
      let name;
      const conjureSetupTitle = tmp7(tmp2[26]).conjureSetupTitle;
      projectId(tmp2[26]);
      if (stateFromStores != null) {
        name = stateFromStores.name;
      }
      conjureSetupTitleResult = conjureSetupTitle(name);
    } else {
      const intl3 = tmp7(tmp2[23]).intl;
      conjureSetupTitleResult = intl3.string(tmp(tmp2[8]).I2XSKe);
    }
    obj8 = { title: conjureSetupTitleResult, subtitle: formatToPlainStringResult, trailing: memo(projectId(tmp2[27]).ActionSheetCloseButton, obj9) };
    formatToPlainStringResult = undefined;
    if (null != tmp18.progress) {
      const intl4 = tmp7(tmp2[23]).intl;
      formatToPlainStringResult = intl4.formatToPlainString(tmp(tmp2[8]).hoevP8, tmp18.progress);
    }
    tmp42Result = undefined;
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
      let tmp34Result8 = null;
      let tmp43 = closure_6;
      const obj10 = { style: tmp4Result.footer, ref, onLayout, children: items11 };
      const tmp42 = closure_13;
      if (null != tmp18.status) {
        let str3 = "text-muted";
        const Text = tmp7(tmp2[28]).Text;
        if (tmp18.statusIsError) {
          str3 = "text-feedback-critical";
        }
        ({ status: obj11.accessibilityLabel, status: obj11.children } = tmp18);
        const obj12 = { variant: "body-xs/normal", color: str3, lineClamp: projectId(tmp2[26]).SETUP_STATUS_MAX_LINES, accessibilityLabel: null, accessibilityLiveRegion: "polite", children: null };
        tmp34Result8 = tmp34(Text, obj12);
      }
      items11 = [tmp34Result8, ];
      const obj13 = { bottom: true, children: tmp34Result };
      items11[1] = memo(projectId(tmp2[29]).SafeAreaPaddingView, obj13);
      tmp42Result = tmp42(tmp43, obj10);
    }
    let tmp34Result9 = null;
    tmp46 = closure_6;
    obj14 = { style: tmp4Result.container, children: items12 };
    if (!isScoped) {
      tmp34Result9 = null;
      if (memo.length > 1) {
        tmp34Result9 = null;
        if (null != found) {
          const obj15 = { tabs: memo, selected: found, onSelect: tmp27[1] };
          tmp34Result9 = tmp34(SettingsTabStrip, obj15, memo.join(","));
        }
      }
    }
    items12 = [tmp34Result9, , , , , , , , , , ];
    if (isScoped) {
      fields = tmp18.fields;
    } else {
      fields = null;
    }
    items12[1] = fields;
    let tmp45Result = null;
    if (!isScoped) {
      tmp45Result = null;
      if ("project" === found) {
        const obj16 = { spacing: tmp(tmp2[10]).space.PX_24, children: items13 };
        const Stack = tmp7(tmp2[30]).Stack;
        items13 = [tmpResultResult.fields, ];
        const obj17 = { projectId, canEdit: tmp13 };
        items13[1] = memo(tmp(tmp2[31]), obj17, projectId);
        tmp45Result = tmp45(Stack, obj16);
      }
    }
    items12[2] = tmp45Result;
    let tmp34Result10 = null;
    if (!isScoped) {
      tmp34Result10 = null;
      if ("linked" === found) {
        const obj19 = { linkedApps: tmp19, onOpenSettings: openLinkedAppSettings, onConnectApp: tmp54 };
        tmp54 = undefined;
        const tmpResult2 = tmp(tmp2[32]);
        if (tmp13) {
          tmp54 = callback;
        }
        tmp34Result10 = tmp34(tmpResult2, obj19);
      }
    }
    items12[3] = tmp34Result10;
    let tmp34Result11 = null;
    if (!isScoped) {
      tmp34Result11 = null;
      if ("database" === found) {
        const obj20 = {
          hasPreview: null,
          isLive: null,
          hasConnectedApps: tmp19.callers.length > 0 || tmp19.targets.length > 0,
          onManageBackups: callback1,
          onOpenConnectedApps() {
                return closure_13("linked");
              }
        };
        ({ hasPreview: obj18.hasPreview, live: obj18.isLive } = tmp19);
        tmp34Result11 = tmp34(tmp(tmp2[33]), obj20);
      }
    }
    items12[4] = tmp34Result11;
    let experimentalFields = null;
    if (!isScoped) {
      experimentalFields = null;
      if ("experimental" === found) {
        experimentalFields = tmpResultResult.experimentalFields;
      }
    }
    items12[5] = experimentalFields;
    let secretFields = null;
    if (!isScoped) {
      secretFields = null;
      if ("secrets" === found) {
        secretFields = tmp18.secretFields;
      }
    }
    items12[6] = secretFields;
    let tmp34Result12 = null;
    if (!isScoped) {
      tmp34Result12 = null;
      if ("permissions" === found) {
        tmp34Result12 = null;
        if (null != tmp20) {
          const obj21 = { permissions: tmp20 };
          tmp34Result12 = tmp34(tmp(tmp2[34]), obj21);
        }
      }
    }
    items12[7] = tmp34Result12;
    let tmp34Result13 = null;
    if (!isScoped) {
      tmp34Result13 = null;
      if ("model" === found) {
        const obj38 = { projectId };
        tmp34Result13 = tmp34(tmp7(tmp2[35]).ConjureModelSettingsContent, obj38);
      }
    }
    items12[8] = tmp34Result13;
    let tmp60 = null;
    if (!isScoped) {
      tmp60 = null;
      if (null == found) {
        let tmp34Result14;
        if (stateFromStores2) {
          const obj39 = { variant: "body-sm/normal", color: "text-muted", children: intl5.string(tmp(tmp2[8]).lJJayk) };
          const Text2 = tmp7(tmp2[28]).Text;
          intl5 = tmp7(tmp2[23]).intl;
          tmp34Result14 = tmp34(Text2, obj39);
        } else {
          tmp34Result14 = tmp34(tmp7(tmp2[36]).ActivityIndicator, {});
        }
        tmp60 = tmp34Result14;
      }
    }
    items12[9] = tmp60;
    let tmp62 = null;
    if (!isScoped) {
      tmp62 = null;
      if (hasItem) {
        if ("linked" !== found) {
          tmp62 = tmp34Result;
        }
        tmp62 = null;
      }
    }
    items12[10] = tmp62;
    return memo(ActionSheet, obj7);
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
    intl = tabs(index[23]).intl;
    return obj;
  }), items);
  const tmp5 = tabs(tmp[37]);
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
    tmp9Result = tmp9(tmp4(tmp[38]).Tabs, obj3);
  } else {
    const obj4 = { state: segmentedControlState };
    tmp9Result = tmp9(tmp4(tmp[39]).SegmentedControl, obj4);
  }
  return closure_12(tmp10, obj2);
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
let ConjureProjectStore = ConjureProjectStore_mod;
({ canPublishProject: c9, isProjectOwner: c10 } = ConjureProjectStore);
ConjureProjectStore = ConjureProjectStore_mod;
({ jsx: closure_12, jsxs: map1 } = Fragment);
const ConjureSettingsSheet_str = "ConjureSettingsSheet";
let obj = { project: _modDef4381.W0eQfN, app: _modDef4381.lFaJYF, secrets: _modDef4381.vDpCPU, permissions: _modDef4381.mfJiDj, model: _modDef4381.Rs3qc9, linked: _modDef4381.fBEHdq, database: _modDef4381["8sBs86"], experimental: _modDef4381["0Pe9uw"] };
let closure_16 = createStyles.createStyles((paddingBottom) => {
  obj = { container: { gap: nativeDefault.space.PX_16, paddingBottom }, footer: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 } };
  ({ gap: nativeDefault.space.PX_16, paddingBottom });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureSettingsSheet.tsx");

export default ConjureSettingsSheet;
export const CONJURE_SETTINGS_SHEET_KEY = "ConjureSettingsSheet";
