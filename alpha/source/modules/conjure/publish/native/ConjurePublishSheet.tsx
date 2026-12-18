// Module ID: 19463
// Function ID: 19464
// Name: ConjurePublishSheet
// Dependencies: [19, 17, 2173, 7953, 5481, 21, 5327, 575, 5764, 19462, 10979, 504, 8978, 7952, 7751, 19464, 12599, 5849, 1114, 4462, 7804, 5855, 7720, 5869, 19471, 6803, 1189, 2]
// Exports: default

// Module 19463 (ConjurePublishSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import GuildIcon from "GuildIcon" /* 6803 */;
import conjureAppInServer from "conjureAppInServer" /* 7952 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10979 */;
import showConjurePublishSheet from "showConjurePublishSheet" /* 19462 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import UserProfileStore from "UserProfileStore" /* 7953 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

const GuildIconDefault = GuildIcon;
let importDefault;

let c9;
let metroImportAll;
let obj2;
let obj3;
function hidePublishSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
}
function PublishSheetBody(project) {
  let NEPcoi;
  let disabled;
  let handlePublish;
  let items2;
  let items3;
  let obj4;
  let obj9;
  let onConjureIcon;
  let onLayout;
  let ref;
  let review;
  let saveError;
  let tmp6Result;
  project = project.project;
  const publish = project.publish;
  const entryPoint = project.entryPoint;
  const tmp3 = publish(8978)();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  const tmp4 = closure_10;
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = tmp4(num);
  let obj = project(504);
  const items = [ApplicationStore, UserProfileStore];
  const items1 = [project, publish.guildId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const obj = conjureAppInServer;
    return obj.readConjureBotInGuild(project, publish.guildId);
  }, items1);
  const context = react.useContext(tmp(7751));
  let transitionState;
  if (context != null) {
    transitionState = context.transitionState;
  }
  let tmp11 = null == transitionState;
  const tmpResult = publish(19464);
  if (!tmp11) {
    tmp11 = "visible" === transitionState;
  }
  const obj2 = { open: tmp11, close: hidePublishSheet, placesViewsAsFirstPublish: tmp6Result.conjurePlacesViewsAsFirstPublish(project.install_scope, publish.status, stateFromStores) };
  tmp6Result = project(12599);
  ({ review, saveError, disabled, handlePublish, onConjureIcon } = tmpResult(project, publish, entryPoint, obj2));
  tmpResult(project, publish, entryPoint, obj2);
  if (saveError == null) {
    saveError = publish.failure;
  }
  publish(5849)(() => true, review.saving);
  const reason = review.reason;
  const intl = tmp6(1114).intl;
  const string = intl.string;
  if ("adds_surfaces" === reason) {
    NEPcoi = tmp(4462).wnZ4yU;
  } else {
    NEPcoi = tmp(4462).NEPcoi;
  }
  const obj3 = { startExpanded: review.editable, keyboardShouldPersistTaps: "handled", dismissAccessibilityLabel: string(NEPcoi), footer: closure_9(View, obj4), children: closure_8(View, obj9) };
  let tmp15Result = null;
  obj4 = { style: tmp4Result.footer, ref, onLayout, children: items2 };
  const ActionSheet = tmp6(7804).ActionSheet;
  if (null != saveError) {
    const obj5 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", style: tmp4Result.footerError, children: saveError };
    tmp15Result = tmp15(tmp6(5855).Text, obj5);
  }
  items2 = [tmp15Result, ];
  let tmp15Result2 = null;
  const obj6 = { bottom: true, style: tmp4Result.footerBody, children: items3 };
  const SafeAreaPaddingView = tmp6(7720).SafeAreaPaddingView;
  if (null != review.destination) {
    const obj7 = { destination: review.destination };
    tmp15Result2 = tmp15(PublishDestination, obj7);
  }
  items3 = [tmp15Result2, ];
  const obj8 = { variant: "primary", size: "md", text: publish.label, disabled, loading: review.saving, onPress: handlePublish };
  items3[1] = closure_8(project(5869).Button, obj8);
  items2[1] = closure_9(SafeAreaPaddingView, obj6);
  obj9 = { style: tmp4Result.content, children: closure_8(publish(19471), { review, onConjureIcon }) };
  return closure_8(ActionSheet, obj3);
}
function PublishDestination(destination) {
  let intl2;
  let items;
  let items1;
  let name;
  let tmp10;
  let tmp11;
  let tmp8;
  destination = destination.destination;
  const tmp = closure_11();
  if ("server" === destination.type) {
    name = destination.guild.name;
  } else {
    const intl = intl3.intl;
    name = intl.string(_modDef4462["11Xr/r"]);
  }
  const obj = { style: tmp.destination, accessible: true, children: items };
  if ("server" === destination.type) {
    const obj2 = { guild: destination.guild, size: GuildIcon.GuildIconSizes.NORMAL };
    const tmp15 = GuildIconDefault;
    tmp11 = metroImportAll(tmp15, obj2);
    tmp8 = require;
    tmp10 = metroImportAll;
  } else {
    tmp8 = require;
    const obj3 = { user: destination.user, guildId: "t", size: native.AvatarSizes.NORMAL, accessible: true };
    const Avatar = native.Avatar;
    tmp10 = metroImportAll;
    tmp11 = metroImportAll(Avatar, obj3);
  }
  items = [tmp11, ];
  const obj4 = { style: tmp.destinationText, children: items1 };
  const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: intl2.string(_modDef4462.XHjO6t) };
  const Text = tmp8(5855).Text;
  intl2 = tmp8(1114).intl;
  items1 = [tmp10(Text, obj5), tmp10(tmp8(5855).Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name })];
  items[1] = React4(View, obj4);
  return React4(View, obj);
}
const View = react_native.View;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = { content: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 }, footer: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE }, footerError: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 }, footerBody: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12 } };
  ({ gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE });
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 });
  ({ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12 });
  return obj;
});
createStyles = createStyles_mod;
let obj = { destination: obj2, destinationText: obj3 };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexShrink: 1, gap: nativeDefault.space.PX_4 / 2 };
let closure_11 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishSheet.tsx");

export default function ConjurePublishSheet(projectId) {
  let closure_1;
  let entryPoint;
  let publishOptions;
  projectId = projectId.projectId;
  ({ publishOptions, entryPoint } = projectId);
  let tmp = useConjurePublishActionDefault(projectId, publishOptions);
  let obj = projectId(504);
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  importDefault = tmp3;
  const items2 = [tmp3];
  const effect = react.useEffect(() => {
    const tmp = closure_1;
    if (tmp) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
    }
  }, items2);
  let tmp5 = null;
  if (null != tmp) {
    tmp5 = null;
    if (null != stateFromStores) {
      const obj2 = { project: stateFromStores, publish: tmp, entryPoint };
      tmp5 = closure_8(PublishSheetBody, obj2);
    }
  }
  return tmp5;
};
