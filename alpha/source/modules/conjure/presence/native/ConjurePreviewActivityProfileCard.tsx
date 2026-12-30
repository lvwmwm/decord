// Module ID: 19042
// Function ID: 19043
// Name: ConjurePreviewActivityProfileCard
// Dependencies: [32, 19, 17, 2174, 11046, 5552, 19041, 21, 5398, 575, 1384, 8154, 1189, 504, 8009, 16404, 16387, 19043, 10838, 9569, 1114, 5553, 4499, 19044, 7887, 5926, 6122, 1419, 8098, 16394, 16397, 16417, 5940, 13070, 19045, 2]
// Exports: default

// Module 19042 (ConjurePreviewActivityProfileCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import components_Button_Button from "components/Button/Button" /* 5940 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 8154 */;
import joinConjurePreviewActivityDefault from "joinConjurePreviewActivity" /* 19044 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 11046 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePreviewPresenceStore from "ConjurePreviewPresenceStore" /* 19041 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c10;
let closure_12;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let size;
let size1;
let size2;
let tmp3;
let unpackModuleId;
const LinkExternalSmallIcon = tmp3(13070);
function MaybeLink(href) {
  href = href.href;
  const children = href.children;
  let tmp = children;
  if (null != href) {
    let obj = {
      accessibilityRole: "link",
      onPress() {
          const obj = MaskedLinkUtils;
          const obj2 = { href };
          return obj.handleClick(obj2);
        },
      children
    };
    tmp = closure_10(href(1189).PressableOpacity, obj);
  }
  return tmp;
}
function ConjurePreviewActivityProfileCardContent(projectId) {
  let Text;
  let activity;
  let closure_3;
  let closure_6;
  let conjurePreviewActivityFrame;
  let details_url;
  let first;
  let intl2;
  let intl4;
  let intl5;
  let intl6;
  let isSelf;
  let items10;
  let items11;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let largeImage;
  let large_text;
  let large_url;
  let name;
  let obj12;
  let obj15;
  let obj17;
  let obj20;
  let obj5;
  let obj6;
  let onClose;
  let previewApplicationId;
  let previewFrameId;
  let project;
  let smallImage;
  let string;
  let style;
  let tmp11Result5;
  let tmp11Result6;
  let tmp24Result2;
  let tmp4Result15;
  let tmp4Result16;
  projectId = projectId.projectId;
  ({ project, activity, previewApplicationId } = projectId);
  ({ previewFrameId, onClose } = projectId);
  _slicedToArray = undefined;
  previewFrameId = undefined;
  let previewActivityJoinSecret;
  let previewActivityButtonUrls;
  ({ isSelf, style } = projectId);
  let tmp = closure_13();
  let obj = previewFrameId;
  [first, _slicedToArray] = previewFrameId.useState(false);
  const items = [previewActivityButtonUrls];
  const items1 = [previewApplicationId];
  const obj2 = projectId(onClose[13]);
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let application;
    if (null != previewApplicationId) {
      application = ApplicationStore.getApplication(tmp);
    }
    return application;
  }, items1);
  let obj3 = projectId(onClose[13]);
  const items2 = [ConjurePreviewPauseStore];
  const items3 = [projectId];
  const stateFromStores1 = obj3.useStateFromStores(items2, () => ConjurePreviewPauseStore.isPaused(projectId), items3);
  if (null != previewApplicationId) {
    const tmp4Result = projectId(onClose[14]);
    conjurePreviewActivityFrame = tmp4Result.getConjurePreviewActivityFrame(previewApplicationId);
  }
  if (previewFrameId == null) {
    let id;
    if (conjurePreviewActivityFrame != null) {
      id = conjurePreviewActivityFrame.id;
    }
    previewFrameId = id;
  }
  if (previewFrameId == null) {
    previewFrameId = null;
  }
  const tmp12 = previewApplicationId(onClose[15])(activity);
  const tmp4Result9 = projectId(onClose[16]);
  const imageForActivity = tmp4Result9.useImageForActivity(activity, stateFromStores, "user_profile_activity_native");
  ({ largeImage, smallImage } = imageForActivity);
  const tmp4Result10 = projectId(onClose[17]);
  const previewActivityPartyText = tmp4Result10.getPreviewActivityPartyText(activity);
  const tmp4Result11 = projectId(onClose[17]);
  previewActivityJoinSecret = tmp4Result11.getPreviewActivityJoinSecret(activity);
  let buttons = activity.buttons;
  const tmp4Result12 = projectId(onClose[17]);
  const result = tmp4Result12.hasPreviewActivityJoin(activity);
  if (buttons == null) {
    buttons = [];
  }
  const tmp4Result13 = projectId(onClose[17]);
  previewActivityButtonUrls = tmp4Result13.getPreviewActivityButtonUrls(activity);
  const tmp17 = previewApplicationId(onClose[18])(activity);
  if (tmp17) {
    name = activity.name;
  } else {
    name = activity.details;
    if (name == null) {
      name = activity.name;
    }
  }
  if (!tmp17) {
    details_url = activity.details_url;
  }
  const tmp18 = tmp17 ? activity.details : activity.state;
  const tmp19 = tmp17 ? activity.details_url : activity.state_url;
  if (tmp17) {
    large_text = activity.state;
  } else {
    const assets = activity.assets;
    if (assets != null) {
      large_text = assets.large_text;
    }
  }
  if (tmp17) {
    large_url = activity.state_url;
  } else {
    const assets2 = activity.assets;
    if (assets2 != null) {
      large_url = assets2.large_url;
    }
  }
  const tmp20 = tmp17 && !previewApplicationId(onClose[19])(activity) && null != activity.party;
  const intl = tmp4(tmp5[20]).intl;
  if (null != project) {
    let Dr7eiy;
    let tmp26Result;
    let tmp26Result13;
    const tmp4Result14 = projectId(onClose[21]);
    if (tmp4Result14.isProjectGuildCollaborationEnabled(project)) {
      Dr7eiy = tmp11(tmp5[22]).IFjh8n;
    }
    const items4 = [previewActivityJoinSecret, onClose, previewApplicationId, previewFrameId];
    const tmp21Result = tmp21(Dr7eiy);
    const callback = obj.useCallback(() => {
      let tmp2 = null != previewApplicationId;
      const tmp = previewApplicationId;
      if (tmp2) {
        tmp2 = null != previewActivityJoinSecret;
      }
      if (tmp2) {
        const obj = { applicationId: tmp, secret: previewActivityJoinSecret, frameId: previewFrameId };
        tmp2 = joinConjurePreviewActivityDefault(obj);
      }
      if (tmp2) {
        closure_3(true);
        if (onClose != null) {
          onClose();
        }
      }
    }, items4);
    const obj4 = { style: items5, title: tmp12.text, titleStyle: tmp.cardTitle, titleIcon: closure_10(previewActivityJoinSecret, obj5), children: items10 };
    items5 = [tmp.card, style];
    obj5 = { style: tmp.previewTag, children: closure_10(Text, obj6) };
    obj6 = { variant: "body-xs/medium", color: "text-muted", children: intl2.string(previewApplicationId(onClose[22])["2T2jB8"]) };
    const tmp11Result = previewApplicationId(onClose[24]);
    Text = tmp4(tmp5[25]).Text;
    intl2 = tmp4(tmp5[20]).intl;
    const obj7 = { style: tmp.body, children: items7 };
    const obj8 = { style: tmp.imageBox, children: items6 };
    if (null != largeImage) {
      const obj9 = { source: tmp4Result15.makeSource(largeImage.src), accessibilityLabel: largeImage.alt, style: tmp.largeImage };
      const tmp11Result4 = previewApplicationId(onClose[26]);
      tmp4Result15 = projectId(onClose[27]);
      tmp26Result = tmp26(tmp11Result4, obj9);
    } else {
      const obj10 = { size: "md", color: previewApplicationId(onClose[9]).colors.ICON_MUTED };
      const GameControllerIcon = tmp4(tmp5[28]).GameControllerIcon;
      tmp26Result = tmp26(GameControllerIcon, obj10);
    }
    items6 = [tmp26Result, ];
    let tmp26Result8 = null;
    if (null != smallImage) {
      const obj11 = { style: tmp.smallImageWrap, children: closure_10(tmp11Result5, obj12) };
      obj12 = { source: tmp4Result16.makeSource(smallImage.src), accessibilityLabel: smallImage.alt, style: tmp.smallImage };
      tmp11Result5 = previewApplicationId(onClose[26]);
      tmp4Result16 = projectId(onClose[27]);
      tmp26Result8 = tmp26(tmp27, obj11);
    }
    items6[1] = tmp26Result8;
    items7 = [closure_11(previewActivityJoinSecret, obj8), ];
    const obj13 = { style: tmp.details, children: items8 };
    const obj14 = { href: details_url, children: closure_10(projectId(onClose[25]).Text, obj15) };
    obj15 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: name };
    items8 = [closure_10(MaybeLink, obj14), , , ];
    let tmp26Result9 = null;
    if (null != tmp18) {
      tmp26Result9 = null;
      if ("" !== tmp18) {
        const obj16 = { href: tmp19, children: closure_10(projectId(onClose[25]).Text, obj17) };
        obj17 = { variant: "body-xs/medium", color: "text-default", lineClamp: 1, children: tmp18 };
        tmp26Result9 = tmp26(tmp32, obj16);
      }
    }
    items8[1] = tmp26Result9;
    let tmp24Result = null;
    if (!tmp20) {
      if (null == large_text) {
        tmp24Result = null;
      }
      let tmp26Result10 = null;
      const obj18 = { style: tmp.stateRow, children: items9 };
      if (null != large_text) {
        tmp26Result10 = null;
        if ("" !== large_text) {
          const obj19 = { href: large_url, children: closure_10(projectId(onClose[25]).Text, obj20) };
          obj20 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: large_text };
          tmp26Result10 = tmp26(tmp32, obj19);
        }
      }
      items9 = [tmp26Result10, ];
      let tmp26Result11 = null;
      if (null != previewActivityPartyText) {
        const obj21 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: previewActivityPartyText };
        tmp26Result11 = tmp26(tmp4(tmp5[25]).Text, obj21);
      }
      items9[1] = tmp26Result11;
      tmp24Result = tmp24(tmp27, obj18);
    }
    items8[2] = tmp24Result;
    const obj22 = { activity, style: tmp.badges };
    items8[3] = closure_10(previewApplicationId(onClose[29]), obj22);
    items7[1] = closure_11(previewActivityJoinSecret, obj13);
    items10 = [closure_11(previewActivityJoinSecret, obj7), , , ];
    let tmp26Result12 = null;
    if (previewApplicationId(onClose[30])(activity)) {
      const obj23 = { start: activity.timestamps.start, end: activity.timestamps.end };
      tmp26Result12 = tmp26(tmp11(tmp5[31]), obj23);
    }
    items10[1] = tmp26Result12;
    if (buttons.length > 0) {
      const obj24 = {
        style: tmp.actions,
        children: buttons.map((text, index) => {
              let tmp2Result;
              const tmp = closure_6[index];
              let closure_0 = tmp;
              let tmp3 = require;
              let obj = {
                variant: "secondary",
                size: "sm",
                text,
                icon: tmp2Result,
                iconPosition: "end",
                onPress() {
                  let tmp8Result;
                  if (null != closure_0) {
                    const obj3 = previewApplicationId(onClose[10]);
                    const url = obj3.safeParseWithQuery(tmp);
                    let protocol;
                    const tmp8 = previewApplicationId;
                    if (url != null) {
                      protocol = url.protocol;
                    }
                    let tmp3 = null != protocol;
                    if (tmp3) {
                      let hostname;
                      if (url != null) {
                        hostname = url.hostname;
                      }
                      tmp3 = null != hostname;
                    }
                    if (tmp3) {
                      const obj = { href: tmp8Result.format(url), trusted: false };
                      const handleClick = projectId(onClose[11]).handleClick;
                      projectId(onClose[11]);
                      tmp8Result = tmp8(onClose[10]);
                      handleClick(obj);
                    }
                  }
                }
              };
              tmp2Result = undefined;
              const Button = components_Button_Button.Button;
              if (null != tmp) {
                tmp2Result = tmp2(LinkExternalSmallIcon.LinkExternalSmallIcon, {});
              }
              return authStore(Button, obj, "" + index + ":" + text);
            })
      };
      tmp26Result13 = tmp26(tmp27, obj24);
    } else {
      tmp26Result13 = null;
      if (result) {
        const obj25 = { style: tmp.actions, children: tmp24Result2 };
        if (isSelf) {
          const obj26 = { children: items11 };
          const obj27 = {
            variant: "secondary",
            size: "sm",
            icon: closure_10(projectId(onClose[34]).DoorEnterIcon, {}),
            text: intl5.string(previewApplicationId(onClose[22]).RCAaRG),
            disabled: true,
            onPress() {

                    }
          };
          const Button2 = tmp4(tmp5[32]).Button;
          intl5 = tmp4(tmp5[20]).intl;
          items11 = [closure_10(Button2, obj27), ];
          const obj28 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hint, children: intl6.string(previewApplicationId(onClose[22]).zzvhcG) };
          const Text3 = tmp4(tmp5[25]).Text;
          intl6 = tmp4(tmp5[20]).intl;
          items11[1] = closure_10(Text3, obj28);
          tmp24Result2 = tmp24(closure_12, obj26);
        } else {
          tmp24Result2 = null;
          if (null != previewActivityJoinSecret) {
            const obj29 = { variant: "primary", size: "sm", icon: closure_10(projectId(onClose[34]).DoorEnterIcon, {}), text: string(first ? tmp11Result6.MqK4L0 : tmp11Result6.RCAaRG), disabled: !(!stateFromStores1 && null != previewApplicationId && null != previewFrameId), onPress: callback };
            let Button = tmp4(tmp5[32]).Button;
            const intl3 = tmp4(tmp5[20]).intl;
            string = intl3.string;
            tmp11Result6 = previewApplicationId(onClose[22]);
            const items12 = [closure_10(Button, obj29), ];
            let tmp26Result14 = null;
            const tmp39 = closure_12;
            if (!(!stateFromStores1 && null != previewApplicationId && null != previewFrameId)) {
              const obj30 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hint, children: intl4.string(previewApplicationId(onClose[22]).WWGzqz) };
              const Text2 = tmp4(tmp5[25]).Text;
              intl4 = tmp4(tmp5[20]).intl;
              tmp26Result14 = tmp26(Text2, obj30);
            }
            const obj31 = { children: items12 };
            items12[1] = tmp26Result14;
            tmp24Result2 = tmp24(tmp39, obj31);
          }
        }
        tmp26Result13 = tmp26(tmp27, obj25);
      }
    }
    items10[2] = tmp26Result13;
    const obj32 = { variant: "body-xs/normal", color: "text-muted", children: tmp21Result };
    items10[3] = closure_10(projectId(onClose[25]).Text, obj32);
    return closure_11(tmp11Result, obj4);
  }
  Dr7eiy = tmp11(tmp5[22]).Dr7eiy;
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, cardTitle: obj3, previewTag: obj4, body: obj5, imageBox: size, largeImage: size1, smallImageWrap: rect, smallImage: size2, details: obj6, stateRow: obj7, badges: obj8, actions: obj9, hint: { textAlign: "center" } };
obj2 = { gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_0 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
size = { width: 60, height: 60, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center" };
size1 = { width: 60, height: 60, borderRadius: nativeDefault.radii.xs };
rect = { position: "absolute", right: -nativeDefault.space.PX_4, bottom: -nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
size2 = { width: 24, height: 24, borderRadius: nativeDefault.radii.round };
obj6 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj7 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
obj8 = { flexDirection: "row", flexWrap: "wrap", columnGap: nativeDefault.space.PX_8 };
obj9 = { gap: nativeDefault.space.PX_6 };
let closure_13 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/presence/native/ConjurePreviewActivityProfileCard.tsx");

export default function ConjurePreviewActivityProfileCard(projectId) {
  let onClose;
  let previewFrameId;
  let style;
  projectId = projectId.projectId;
  const userId = projectId.userId;
  const isSelf = projectId.isSelf;
  let previewApplicationId;
  ({ previewFrameId, style, onClose } = projectId);
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const obj = projectId(isSelf[13]);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  const tmp2 = projectId;
  const tmp3 = isSelf;
  if (previewApplicationId == null) {
    let prop;
    if (stateFromStores != null) {
      prop = stateFromStores.preview_application_id;
    }
    previewApplicationId = prop;
  }
  if (previewApplicationId == null) {
    let application_id;
    if (stateFromStores != null) {
      application_id = stateFromStores.application_id;
    }
    previewApplicationId = application_id;
  }
  if (previewApplicationId == null) {
    previewApplicationId = null;
  }
  const items2 = [ConjurePreviewPresenceStore];
  const items3 = [isSelf, previewApplicationId, projectId, userId];
  const tmp2Result = tmp2(tmp3[13]);
  const stateFromStores1 = tmp2Result.useStateFromStores(items2, () => {
    let activity;
    const tmp = isSelf;
    if (tmp) {
      let localActivity = null;
      if (null != previewApplicationId) {
        localActivity = ConjurePreviewPresenceStore.getLocalActivity(tmp7);
      }
      activity = localActivity;
    } else {
      const remoteEntries = ConjurePreviewPresenceStore.getRemoteEntries(projectId);
      const found = remoteEntries.find((userId) => userId.userId === userId);
      activity = undefined;
      if (found != null) {
        activity = found.activity;
      }
      if (activity == null) {
        activity = null;
      }
    }
    return activity;
  }, items3);
  let tmp8 = null;
  if (null != stateFromStores1) {
    const obj2 = { projectId, project: stateFromStores, activity: stateFromStores1, isSelf, previewApplicationId, previewFrameId, style, onClose };
    tmp8 = closure_10(ConjurePreviewActivityProfileCardContent, obj2);
  }
  return tmp8;
};
