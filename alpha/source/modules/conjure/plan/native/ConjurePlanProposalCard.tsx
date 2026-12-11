// Module ID: 19358
// Function ID: 19359
// Name: ConjurePlanProposalCard
// Dependencies: [5, 32, 19, 17, 5425, 21, 5242, 575, 19359, 19364, 19365, 5958, 19107, 19108, 1113, 4381, 19366, 5762, 19361, 6723, 19163, 19367, 19370, 19373, 504, 19375, 19374, 19090, 19357, 19376, 19383, 19384, 19385, 19387, 5776, 19389, 2]
// Exports: default

// Module 19358 (ConjurePlanProposalCard)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import FastImageDefault from "FastImage" /* 5958 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6723 */;
import useConjureAttachmentImage from "useConjureAttachmentImage" /* 19107 */;
import openConjureNativeImages from "openConjureNativeImages" /* 19108 */;
import ConjureNativeMarkdown from "ConjureNativeMarkdown" /* 19163 */;
import conjurePlanOverlayDesign from "conjurePlanOverlayDesign" /* 19359 */;
import conjurePlanDesign from "conjurePlanDesign" /* 19361 */;
import useConjureOverlayBackgroundDefault from "useConjureOverlayBackground" /* 19364 */;
import AssetRegistryDefault from "AssetRegistry" /* 19365 */;
import ConjurePlanWidgetDefault from "ConjurePlanWidget" /* 19384 */;
import ConjurePlanAutomodExamplesDefault from "ConjurePlanAutomodExamples" /* 19385 */;
import ConjurePlanBotPreviewDefault from "ConjurePlanBotPreview" /* 19387 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault, stack;

let c9;
let closure_12;
let items;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let unpackModuleId;
function PlanOverlayWidget(arg0) {
  let alt;
  let items;
  let items1;
  let items2;
  let num;
  let onError;
  let projectId;
  let src;
  ({ projectId, src, alt, size, onError } = arg0);
  const tmp = closure_14();
  const tmp4 = useConjureOverlayBackgroundDefault;
  const tmp4Result = tmp4(projectId, AssetRegistryDefault);
  const obj = conjurePlanOverlayDesign;
  const size2 = obj.conjurePlanOverlayWidgetBox(size);
  let tmp9Result = null;
  const obj2 = { style: tmp.overlayDesign, children: items1 };
  const tmp6 = authStore2;
  const tmp7 = React4;
  if (null != tmp4Result.src) {
    let src2;
    const tmp2Result = FastImageDefault;
    const tmp9 = unpackModuleId;
    if (typeof tmp4Result.src === "string") {
      src2 = { uri: tmp4Result.src };
      const obj3 = { uri: tmp4Result.src };
    } else {
      src2 = tmp4Result.src;
    }
    const obj4 = { source: src2, style: items, resizeMode: "cover", blurRadius: num, onError: tmp4Result.handleError, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
    items = [metroImportAll.absoluteFill, tmp4Result.blurred && tmp.blurredBackground];
    num = undefined;
    if (tmp4Result.blurred) {
      num = 4;
    }
    tmp9Result = tmp9(tmp2Result, obj4);
  }
  items1 = [tmp9Result, ];
  const obj5 = { source: { uri: src }, style: items2, resizeMode: "contain", onError, accessible: true, accessibilityRole: "image", accessibilityLabel: alt };
  items2 = [tmp.overlayWidget, { width: size2.width, height: size2.height }];
  items1[1] = unpackModuleId(FastImageDefault, obj5);
  return tmp6(tmp7, obj2);
}
function PlanDesign(projectId) {
  let intl;
  let obj5;
  let tmp7Result;
  projectId = projectId.projectId;
  const design = projectId.design;
  const alt = projectId.alt;
  const tmp = closure_14();
  let obj = projectId(alt[12]);
  const conjureAttachmentImage = obj.useConjureAttachmentImage(projectId, design.id);
  const src = conjureAttachmentImage.src;
  let tmp7Result2 = null;
  const tmp2 = projectId;
  if (!conjureAttachmentImage.gone) {
    let obj2 = {
      onPress() {
          const items = [];
          const obj2 = { id: design.id, alt };
          items[0] = obj2;
          const obj = openConjureNativeImages;
          return obj.openConjureNativeImages(projectId, items, 0);
        },
      accessibilityRole: "imagebutton",
      accessibilityLabel: alt,
      accessibilityHint: intl.string(design(alt[15]).TvAPIm),
      children: tmp7Result
    };
    intl = tmp2(tmp3[14]).intl;
    const tmp8 = closure_7;
    const tmp9 = design;
    if (null == src) {
      const obj3 = { style: tmp.design, children: closure_11(closure_6, { size: "small" }) };
      tmp7Result = tmp7(closure_9, obj3);
    } else {
      const obj4 = { source: obj5, style: tmp.design, resizeMode: "contain", onError: tmp5 };
      obj5 = { uri: src };
      tmp7Result = tmp7(tmp9(tmp3[11]), obj4);
    }
    tmp7Result2 = tmp7(tmp8, obj2);
  }
  return tmp7Result2;
}
function PlanOverlayDesign(projectId) {
  let alt;
  let c4;
  let closure_2;
  let gone;
  let handleError;
  let intl3;
  let intl4;
  let items;
  let items1;
  let items2;
  let labels;
  let obj8;
  let obj9;
  let src;
  let tmp12Result;
  let tmp15;
  projectId = projectId.projectId;
  const design = projectId.design;
  c4 = undefined;
  let c5;
  size = projectId.size;
  const tmp = closure_14();
  dependencyMap = tmp;
  let tmp2 = projectId;
  const tmp3 = dependencyMap;
  let obj = projectId(19107);
  const conjureAttachmentImage = obj.useConjureAttachmentImage(projectId, design.id);
  ({ src, handleError, gone } = conjureAttachmentImage);
  let obj2 = projectId(19366);
  const obj3 = { ready: null != src };
  const conjurePlanOverlaySlides = obj2.useConjurePlanOverlaySlides(obj3);
  const slide = conjurePlanOverlaySlides.slide;
  ({ labels, pick: c4 } = conjurePlanOverlaySlides);
  if (gone) {
    return null;
  } else {
    const intl = tmp2(1113).intl;
    const stringResult = intl.string(design(4381).mjryK4);
    c5 = stringResult;
    const intl2 = tmp2(1113).intl;
    const stringResult1 = intl2.string(design(4381)["rPpf5/"]);
    const obj4 = { style: tmp.stack, children: items2 };
    const obj5 = {
      onPressIn: tmp6,
      onPress() {
          const items = [];
          const obj2 = { id: design.id, alt };
          items[0] = obj2;
          const obj = openConjureNativeImages;
          return obj.openConjureNativeImages(projectId, items, 0);
        },
      accessibilityRole: "imagebutton",
      accessibilityLabel: tmp15,
      accessibilityHint: intl3.string(design(4381).TvAPIm),
      children: tmp12Result
    };
    tmp15 = stringResult1;
    const tmp10 = closure_12;
    const tmp13 = closure_7;
    if (0 === slide) {
      tmp15 = stringResult;
    }
    intl3 = tmp2(1113).intl;
    if (null == src) {
      const obj6 = { style: items, children: closure_11(closure_6, { size: "small" }) };
      items = [, ];
      ({ overlayDesign: arr2[0], overlayWidgetSlide: arr2[1] } = tmp);
      tmp12Result = tmp12(tmp11, obj6);
    } else if (0 === slide) {
      const obj7 = { style: items1, children: closure_11(design(5958), obj8) };
      items1 = [, ];
      ({ overlayDesign: arr[0], overlayWidgetSlide: arr[1] } = tmp);
      obj8 = { source: obj9, style: tmp.overlayFullWidget, resizeMode: "contain", onError: handleError };
      obj9 = { uri: src };
      tmp12Result = tmp12(tmp11, obj7);
    } else {
      const obj10 = { projectId, src, alt: stringResult1, size, onError: handleError };
      tmp12Result = tmp12(PlanOverlayWidget, obj10);
    }
    items2 = [closure_11(tmp13, obj5), ];
    const obj11 = {
      style: tmp.slidePicker,
      accessibilityRole: "tablist",
      accessibilityLabel: intl4.string(design(4381).EH36X6),
      children: labels.map((children, index) => {
          let Text;
          let obj2;
          let closure_0 = index;
          const items = [closure_2.slideButton, ];
          let slideButtonActive = tmp3;
          const tmp2 = closure_1_7;
          if (slide === index) {
            slideButtonActive = closure_2.slideButtonActive;
          }
          items[1] = slideButtonActive;
          let str = "text-muted";
          const obj = {
            style: items,
            onPress() {
              return c4(index);
            },
            accessibilityRole: "tab",
            accessibilityState: { selected: slide === index },
            children: closure_1_11(Text, obj2)
          };
          Text = projectId(closure_2[17]).Text;
          if (slide === index) {
            str = "text-default";
          }
          obj2 = { variant: "body-xs/medium", color: str, children };
          return closure_1_11(tmp2, obj, children);
        })
    };
    intl4 = tmp2(1113).intl;
    items2[1] = closure_11(closure_9, obj11);
    return tmp10(closure_9, obj4);
  }
}
function PlanReference(arg0) {
  let alt;
  let c0;
  let gone;
  let handleError;
  let id;
  let items;
  let obj5;
  let onOpen;
  let projectId;
  let tmp5;
  let tmp7Result;
  c0 = undefined;
  ({ projectId, id, alt, onOpen } = arg0);
  let tmp = closure_14();
  const obj = useConjureAttachmentImage;
  const conjureAttachmentImage = obj.useConjureAttachmentImage(projectId, id);
  const src = conjureAttachmentImage.src;
  ({ gone, handleError } = conjureAttachmentImage);
  [tmp5, c0] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  if (gone) {
    return null;
  } else {
    let num2 = 64;
    if (null != tmp5) {
      const _Math = Math;
      num2 = Math.min(192, 64 * tmp5);
    }
    const obj2 = { onPress: onOpen, style: items, accessibilityRole: "imagebutton", accessibilityLabel: alt, children: tmp7Result };
    items = [tmp.reference, ];
    const obj3 = { width: num2 };
    items[1] = obj3;
    tmp7Result = null;
    const tmp8 = metroImportDefault;
    if (null != src) {
      const obj4 = {
        source: obj5,
        style: tmp.referenceImage,
        resizeMode: "contain",
        onLoad(nativeEvent) {
              nativeEvent = nativeEvent.nativeEvent;
              let source = nativeEvent;
              if ("source" in nativeEvent) {
                source = nativeEvent.source;
              }
              const tmp = source.width > 0 && source.height > 0;
              if (tmp) {
                _undefined(source.width / source.height);
              }
            },
        onError: handleError,
        accessible: false
      };
      obj5 = { uri: src };
      tmp7Result = tmp7(FastImageDefault, obj4);
    }
    return unpackModuleId(tmp8, obj2);
  }
}
function PlanReferences(projectId) {
  let c1;
  let intl;
  let items;
  projectId = projectId.projectId;
  const proposal = projectId.proposal;
  const tmp = closure_14();
  let obj = projectId(19361);
  const result = obj.conjurePlanReferenceImages(proposal);
  importDefault = result;
  let tmp4 = null;
  if (0 !== result.length) {
    const obj2 = { style: tmp.stack, children: items };
    const obj3 = { variant: "body-xs/medium", color: "text-muted", children: intl.string(_modDef4381.ubBJcy) };
    const Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
    items = [closure_11(Text, obj3), ];
    const obj4 = {
      style: tmp.referenceList,
      children: result.map((alt, index) => {
          const id = alt.id;
          projectId = index;
          let obj = {
            projectId,
            id,
            alt: alt.alt,
            onOpen() {
              const obj = openConjureNativeImages;
              return obj.openConjureNativeImages(projectId, c1, index);
            }
          };
          return closure_1_11(PlanReference, obj, id);
        })
    };
    items[1] = closure_11(closure_9, obj4);
    tmp4 = closure_12(closure_9, obj2);
  }
  return tmp4;
}
let _slicedToArray = _slicedToArray_mod;
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, StyleSheet: metroImportAll, View: c9 } = react_native);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { surface: { padding: 0, overflow: "hidden" }, content: obj2, whatChanged: obj3, footer: obj4, replyHint: { flexShrink: 1 }, design: obj5, overlayDesign: obj6, blurredBackground: obj7, overlayWidget: obj8, stack: obj9, overlayWidgetSlide: obj10, overlayFullWidget: { width: "100%", height: "100%" }, slidePicker: obj11, slideButton: obj12, slideButtonActive: obj13, referenceList: obj14, reference: obj15, referenceImage: { width: "100%", height: "100%" } };
obj2 = { padding: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", flexWrap: "wrap", alignItems: "center", rowGap: nativeDefault.space.PX_8, columnGap: nativeDefault.space.PX_12, padding: nativeDefault.space.PX_12, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj5 = { width: "100%", aspectRatio: 1.5, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, alignItems: "center", justifyContent: "center" };
obj6 = { width: "100%", aspectRatio: conjurePlanOverlayDesign.CONJURE_PLAN_OVERLAY_SCENE_ASPECT_RATIO, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, overflow: "hidden" };
obj7 = { transform: items };
items = [{ scale: 1.04 }];
obj8 = { position: "absolute", top: conjurePlanOverlayDesign.CONJURE_PLAN_OVERLAY_WIDGET_TOP, end: conjurePlanOverlayDesign.CONJURE_PLAN_OVERLAY_WIDGET_END };
obj9 = { gap: nativeDefault.space.PX_8 };
obj10 = { padding: nativeDefault.space.PX_16, alignItems: "center", justifyContent: "center" };
obj11 = { flexDirection: "row", gap: nativeDefault.space.PX_4 };
obj12 = { paddingVertical: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round };
obj13 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj14 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj15 = { height: 64, overflow: "hidden", borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
let closure_14 = createStyles(obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/plan/native/ConjurePlanProposalCard.tsx");

export default function ConjurePlanProposalCard(projectId) {
  let _undefined;
  let c8;
  let closure_4;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items11;
  let items9;
  let obj13;
  let obj15;
  let obj20;
  let obj21;
  let superseded;
  let tmp10Result;
  let tmp13;
  let tmp21Result;
  let tmp29;
  let version;
  projectId = projectId.projectId;
  const proposal = projectId.proposal;
  ({ version, superseded } = projectId);
  if (superseded === undefined) {
    superseded = false;
  }
  let flag = projectId.expanded;
  if (flag === undefined) {
    flag = true;
  }
  const onApprove = projectId.onApprove;
  _slicedToArray = undefined;
  let botExchanges;
  let conjurePlanCommandExchanges;
  let ui;
  c8 = undefined;
  let closure_9;
  let closure_10;
  let closure_11;
  let closure_12;
  let ref;
  closure_14 = undefined;
  const onToggleExpanded = projectId.onToggleExpanded;
  let tmp = closure_14();
  dependencyMap = tmp;
  const str = proposal.summary;
  const trimmed = str.trim();
  let str3;
  if (proposal.what_changed != null) {
    str3 = str2.trim();
  }
  if (str3 == null) {
    str3 = "";
  }
  let items = [trimmed];
  const tmp4 = projectId;
  const memo = botExchanges.useMemo(() => {
    const obj = MarkupUtilsDefault;
    return obj.parse(trimmed, true, ConjureNativeMarkdown.CONJURE_MARKUP_OPTIONS);
  }, items);
  let obj = projectId(19367);
  const conjurePlanSlashCommandNames = obj.useConjurePlanSlashCommandNames(proposal.commands);
  let obj2 = projectId(19370);
  _slicedToArray = obj2.useConjurePlanWidget(projectId, proposal);
  let obj3 = projectId(19373);
  botExchanges = obj3.useConjurePlanBotExchanges(proposal).botExchanges;
  let obj4 = projectId(19373);
  conjurePlanCommandExchanges = obj4.useConjurePlanCommandExchanges(proposal);
  let obj5 = projectId(19359);
  ui = obj5.conjurePlanDesignPreviews(proposal);
  let obj6 = projectId(504);
  let items1 = [closure_10];
  const items2 = [projectId];
  const stateFromStores = obj6.useStateFromStores(items1, () => {
    const project = ConjureProjectStore.getProject(projectId);
    let name;
    if (project != null) {
      name = project.name;
    }
    return name;
  }, items2);
  let obj7 = projectId(504);
  const items3 = [closure_10];
  const items4 = [projectId];
  let tmp10 = proposal;
  const stateFromStores1 = obj7.useStateFromStores(items3, () => {
    const project = ConjureProjectStore.getProject(projectId);
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    return "guild" === install_scope;
  }, items4);
  const tmp11 = proposal(19375)(projectId);
  [tmp13, c8] = _slicedToArray(botExchanges.useState(false), 2);
  const tmp12 = _slicedToArray(botExchanges.useState(false), 2);
  closure_9 = botExchanges.useRef(false);
  closure_10 = botExchanges.useRef(false);
  closure_11 = botExchanges.useRef(true);
  const effect = botExchanges.useEffect(() => {
    closure_11.current = true;
    return () => {
      closure_1_11.current = false;
    };
  }, []);
  let tmp15 = null != onApprove;
  closure_12 = tmp15;
  const items5 = [tmp15];
  const effect1 = botExchanges.useEffect(() => {
    const tmp = closure_12;
    if (!tmp) {
      closure_10.current = false;
      closure_9.current = false;
      _undefined(false);
    }
  }, items5);
  const items6 = [projectId, proposal];
  const effect2 = botExchanges.useEffect(() => {
    closure_10.current = false;
    closure_9.current = false;
    _undefined(false);
  }, items6);
  ref = botExchanges.useRef({ projectId, proposal, superseded, onApprove });
  ref.current = { projectId, proposal, superseded, onApprove };
  const items7 = [proposal.experiences, botExchanges, conjurePlanCommandExchanges];
  closure_14 = botExchanges.useMemo(() => {
    let experiences = proposal.experiences;
    const _Map = Map;
    if (experiences == null) {
      experiences = [];
    }
    const found = experiences.filter((kind) => {
      kind = kind.kind;
      return "bot" === kind || "commands" === kind;
    });
    const _Map1 = new _Map(found.map((id) => {
      const items = [id.id, ];
      const obj = projectId(stack[26]);
      items[1] = obj.getConjurePlanSectionBotExchanges(id, botExchanges, conjurePlanCommandExchanges);
      return items;
    }));
    return _Map1;
  }, items7);
  let tmp19 = closure_12;
  const obj8 = { style: tmp.surface, children: null };
  const obj9 = { style: tmp.content, children: null };
  const tmp20 = proposal(19090);
  if (superseded) {
    let formatToPlainStringResult;
    if (null != version) {
      const intl2 = tmp4(1113).intl;
      const obj10 = { version };
      formatToPlainStringResult = intl2.formatToPlainString(tmp10(4381).YZ3qJs, obj10);
    }
    const obj11 = { title: formatToPlainStringResult, meta: tmp21Result, superseded, expanded: flag, onToggleExpanded, children: closure_11(tmp10Result, obj13) };
    tmp21Result = null;
    if (superseded) {
      const obj12 = { children: intl3.string(tmp10(4381).hF2c41) };
      const ConjureNativeCollapsibleMeta = tmp4(19357).ConjureNativeCollapsibleMeta;
      intl3 = tmp4(1113).intl;
      tmp21Result = tmp21(ConjureNativeCollapsibleMeta, obj12);
    }
    let str4 = stateFromStores;
    tmp10Result = tmp10(19376);
    if (stateFromStores == null) {
      let experiences = proposal.experiences;
      let name;
      if (experiences != null) {
        const first = experiences[0];
        if (first != null) {
          name = first.name;
        }
      }
      str4 = name;
    }
    if (str4 == null) {
      str4 = "";
    }
    let tmp21Result2 = null;
    obj13 = {
      appName: str4,
      inServer: stateFromStores1,
      guild: tmp11,
      intro: tmp19(tmp29, obj21),
      proposal,
      renderPreview(kind) {
          let items;
          let obj5;
          let string;
          let tmp38;
          kind = kind.kind;
          if ("frame" !== kind) {
            if ("overlay_widget" !== kind) {
              if ("user_widget" === kind) {
                let tmp15 = null;
                if (null != closure_4) {
                  const obj2 = {};
                  const tmp19 = ConjurePlanWidgetDefault;
                  const merged = Object.assign(tmp14);
                  tmp15 = unpackModuleId(tmp19, obj2);
                }
                return tmp15;
              } else if ("automod" === kind) {
                let tmp10 = null;
                if (null != proposal.automod) {
                  tmp10 = null;
                  if (proposal.automod.examples.length > 0) {
                    const obj3 = { automod: proposal.automod };
                    tmp10 = unpackModuleId(ConjurePlanAutomodExamplesDefault, obj3);
                  }
                }
                return tmp10;
              } else {
                let items1 = closure_14.get(kind.id);
                if (items1 == null) {
                  items1 = [];
                }
                let tmp3 = null;
                if (items1.length > 0) {
                  const obj = { projectId, exchanges: items1 };
                  tmp3 = unpackModuleId(ConjurePlanBotPreviewDefault, obj);
                }
                return tmp3;
              }
            }
          }
          ui = ui.ui;
          let experienceId;
          const id = kind.id;
          if (ui != null) {
            experienceId = ui.experienceId;
          }
          let tmp25 = null;
          if (id === experienceId) {
            const obj4 = { projectId, design: ui.ui.design, alt: string(obj5.conjurePlanDesignAlt(proposal)) };
            const intl = intl7.intl;
            string = intl.string;
            obj5 = conjurePlanDesign;
            tmp25 = unpackModuleId(PlanDesign, obj4);
          }
          const overlay = tmp23.overlay;
          let experienceId1;
          const id2 = kind.id;
          if (overlay != null) {
            experienceId1 = overlay.experienceId;
          }
          let tmp34 = null;
          if (id2 === experienceId1) {
            const obj6 = { projectId, design: ui.overlay.design, size: ui.overlay.size };
            tmp34 = unpackModuleId(PlanOverlayDesign, obj6);
          }
          if (null != tmp25) {
            const obj7 = { style: stack.stack, children: items };
            items = [tmp25, tmp34];
            tmp38 = authStore2(React4, obj7);
          } else {
            tmp38 = null;
          }
          return tmp38;
        },
      commandNames: conjurePlanSlashCommandNames
    };
    tmp29 = ref;
    if ("" !== trimmed) {
      const obj14 = { variant: "body-md/normal", color: "text-default", children: closure_11(tmp4(19383).ConjurePlanCommandMarkup, obj15) };
      const Text = tmp4(5762).Text;
      obj15 = { markup: memo, commandNames: conjurePlanSlashCommandNames, size: "body-md" };
      tmp21Result2 = tmp21(Text, obj14);
    }
    const items8 = [tmp21Result2, , ];
    let tmp31 = PlanReferences;
    const obj16 = { projectId, proposal };
    items8[1] = closure_11(PlanReferences, obj16);
    let tmp19Result = null;
    if ("" !== str3) {
      const obj17 = { style: tmp.whatChanged, children: items9 };
      const obj18 = { variant: "body-xs/medium", color: "text-muted", children: intl6.string(tmp10(4381).iNS4dl) };
      const Text3 = tmp4(5762).Text;
      intl6 = tmp4(1113).intl;
      items9 = [tmp21(Text3, obj18), ];
      const obj19 = { variant: "body-md/normal", color: "text-default", children: closure_11(tmp4(19383).ConjurePlanCommandText, obj20) };
      const Text4 = tmp4(5762).Text;
      obj20 = { text: str3, commandNames: conjurePlanSlashCommandNames, size: "body-md" };
      items9[1] = closure_11(Text4, obj19);
      tmp19Result = tmp19(tmp22, obj17);
    }
    obj21 = { children: items8 };
    items8[2] = tmp19Result;
    obj9.children = closure_11(tmp23, obj11);
    const items10 = [tmp21(tmp22, obj9), ];
    let tmp19Result2 = null;
    if (null != onApprove) {
      tmp19Result2 = null;
      if (!superseded) {
        const obj22 = { style: tmp.footer, children: items11 };
        const obj23 = {
          text: intl4.string(tmp10(4381)["6S+wRM"]),
          variant: "primary",
          size: "sm",
          disabled: tmp13,
          onPress: trimmed(function*(arg0, value) {
                  let closure_1;
                  let closure_2;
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
                      return { value: "IconComponent", done: "IconComponent" };
                    }
                  } else {
                    let c3;
                    try {
                      let closure_0;
                      let current;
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
                          closure_0 = undefined;
                          current = undefined;
                          if (!ref.current) {
                            if (!ref2.current) {
                              ref.current = true;
                              _undefined(true);
                              c3 = 1;
                              c4 = 2;
                              c5 = 1;
                              const obj4 = { value: tmp(stack[35])(projectId, proposal), done: false };
                              return obj4;
                            }
                          }
                        }
                      } else if (1 === c4) {
                        c3 = 0;
                        current = closure_129_13.current;
                        let tmp69 = current.projectId === closure_129_0;
                        const tmp64 = stack;
                        if (tmp69) {
                          tmp69 = current.proposal === closure_129_1;
                        }
                        if (tmp69) {
                          closure_129_9.current = false;
                          const current4 = closure_129_11.current && !closure_129_10.current;
                          if (current4) {
                            closure_129_8(false);
                          }
                        }
                        throw tmp64;
                      } else if (arg0 === 1) {
                        c5 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 0;
                        current = closure_129_13.current;
                        const tmp49 = current.projectId === closure_129_0 && current.proposal === closure_129_1;
                        if (tmp49) {
                          closure_129_9.current = false;
                          const current3 = closure_129_11.current && !closure_129_10.current;
                          if (current3) {
                            closure_129_8(false);
                          }
                        }
                        c5 = 3;
                        const obj = { value, done: true };
                        return obj;
                      } else {
                        closure_0 = value;
                        current = closure_129_13.current;
                        const tmp100 = closure_0;
                        if (tmp100) {
                          if (closure_129_11.current) {
                            if (current.projectId === closure_129_0) {
                              if (current.proposal === closure_129_1) {
                                if (!current.superseded) {
                                  if (null != current.onApprove) {
                                    closure_129_10.current = true;
                                    current.onApprove();
                                    c3 = 0;
                                    current = closure_129_13.current;
                                    const tmp17 = current.projectId === closure_129_0 && current.proposal === closure_129_1;
                                    if (tmp17) {
                                      closure_129_9.current = false;
                                      current = closure_129_11.current && !closure_129_10.current;
                                      if (current) {
                                        closure_129_8(false);
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                        c3 = 0;
                        current = closure_129_13.current;
                        const tmp31 = current.projectId === closure_129_0 && current.proposal === closure_129_1;
                        if (tmp31) {
                          closure_129_9.current = false;
                          const current2 = closure_129_11.current && !closure_129_10.current;
                          if (current2) {
                            closure_129_8(false);
                          }
                        }
                        c5 = 3;
                        return { value: "IconComponent", done: "IconComponent" };
                      }
                      c5 = 3;
                      return { value: "IconComponent", done: "IconComponent" };
                    } catch (tmp90) {
                      stack = tmp90;
                      if (0 === c3) {
                        c5 = 3;
                        throw tmp90;
                      } else {
                        c4 = 1;
                      }
                    }
                  }
                })
        };
        const Button = tmp4(5776).Button;
        intl4 = tmp4(1113).intl;
        let tmp34 = trimmed;
        items11 = [tmp21(Button, obj23), ];
        const obj24 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.replyHint, children: intl5.string(tmp10(4381).IZoqbR) };
        const Text2 = tmp4(5762).Text;
        intl5 = tmp4(1113).intl;
        items11[1] = closure_11(Text2, obj24);
        tmp19Result2 = tmp19(tmp22, obj22);
      }
    }
    items10[1] = tmp19Result2;
    obj8.children = items10;
    return tmp19(tmp20, obj8);
  }
  let intl = tmp4(1113).intl;
  formatToPlainStringResult = intl.string(tmp10(4381)["3b6e7o"]);
};
