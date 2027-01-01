// Module ID: 19235
// Function ID: 19236
// Name: GuildsBarConjurePinnedApp
// Dependencies: [19, 5302, 5552, 21, 5398, 575, 5917, 19215, 11326, 11048, 504, 19218, 11044, 5835, 19236, 1114, 6122, 1419, 11328, 2]

// Module 19235 (GuildsBarConjurePinnedApp)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let size;
function GuildsBarConjurePinnedAppItem(project) {
  let badge;
  let channelId;
  let cutouts;
  let dmChannelId;
  let hasUnread;
  let name;
  let tmp11Result;
  let tmp2Result;
  project = project.project;
  hasUnread = undefined;
  let mentionCount;
  let tmp = closure_7();
  let obj = project(mentionCount[6]);
  const token = obj.useToken(hasUnread(mentionCount[5]).modules.mobile.GUILD_BAR_ITEM_SIZE);
  const obj2 = project(mentionCount[7]);
  const guildsBarAnimatedWrapperStyles = obj2.useGuildsBarAnimatedWrapperStyles({ disableSelectedColor: true, disableBGColor: true });
  const url = hasUnread(mentionCount[8])(project, 2 * token).url;
  const obj3 = project(mentionCount[9]);
  const conjurePinnedAppDmState = obj3.useConjurePinnedAppDmState(project);
  ({ dmChannelId, hasUnread } = conjurePinnedAppDmState);
  mentionCount = conjurePinnedAppDmState.mentionCount;
  const items = [SelectedChannelStore];
  const obj4 = project(mentionCount[10]);
  const stateFromStores = obj4.useStateFromStores(items, () => channelId.getChannelId(), []);
  const items1 = [project, hasUnread, mentionCount];
  ({ badge, cutouts } = hasUnread(mentionCount[11])({ mentionCount }));
  hasUnread(mentionCount[11])({ mentionCount });
  const memo = react.useMemo(() => {
    let obj = {
      onPress() {
        let obj;
        const openConjurePinnedAppNative = project(mentionCount[12]).openConjurePinnedAppNative;
        const id = project.id;
        project(mentionCount[12]);
        if (hasUnread) {
          obj = { openBotChat: true };
        }
        const result = openConjurePinnedAppNative(id, obj);
      },
      onLongPress() {
        const tmp = project(mentionCount[13]);
        const showActionSheet = tmp.showActionSheet;
        const obj = { key: project(mentionCount[14]).CONJURE_PINNED_APP_SHEET_KEY, content: null };
        showActionSheet(obj);
      }
    };
    return obj;
  }, items1);
  if (mentionCount > 0) {
    const intl = tmp2(tmp3[15]).intl;
    const obj5 = { name: project.name, mentions: mentionCount };
    name = intl.formatToPlainString(tmp2(tmp3[15]).t.hKarnZ, obj5);
  } else {
    name = project.name;
  }
  let tmp13 = null != dmChannelId;
  hasUnread(mentionCount[7]);
  if (tmp13) {
    tmp13 = stateFromStores === dmChannelId;
  }
  if (null != url) {
    const obj8 = { style: tmp.icon, source: tmp2Result.makeSource(url) };
    const tmp4Result2 = hasUnread(mentionCount[16]);
    tmp2Result = project(mentionCount[17]);
    tmp11Result = tmp11(tmp4Result2, obj8);
  } else {
    const obj9 = { applicationId: null, name: null, size: token };
    ({ application_id: obj7.applicationId, name: obj7.name } = project);
    tmp11Result = tmp11(tmp4(tmp3[18]), obj9);
  }
  return <tmp4Result circle={false} selected={tmp13} unread={hasUnread} styles={guildsBarAnimatedWrapperStyles} label={name} overState="Array" config={memo} cutouts={cutouts} externalChildren={badge}>{tmp11Result}</tmp4Result>;
}
const jsx = Fragment.jsx;
let obj = { icon: size };
size = { width: nativeDefault.modules.mobile.GUILD_BAR_ITEM_SIZE, height: nativeDefault.modules.mobile.GUILD_BAR_ITEM_SIZE };
let closure_7 = createStyles.createStyles(obj);
const memoResult = react.memo(function GuildsBarConjurePinnedApp(projectId) {
  projectId = projectId.projectId;
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  let tmp2 = null;
  if (null != stateFromStores) {
    tmp2 = null;
    if ("user" === stateFromStores.install_scope) {
      tmp2 = <GuildsBarConjurePinnedAppItem project={stateFromStores} />;
    }
  }
  return tmp2;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/rail/native/GuildsBarConjurePinnedApp.tsx");

export default memoResult;
