// Module ID: 12082
// Function ID: 12083
// Name: ConjureTurnNotification
// Dependencies: [19, 5302, 5767, 5552, 5256, 11384, 21, 504, 11427, 11437, 11304, 11270, 5925, 11383, 2]

// Module 12082 (ConjureTurnNotification)
import Fragment from "Fragment" /* 21 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11270 */;
import InAppNotificationConstants from "InAppNotificationConstants" /* 11384 */;
import react from "react" /* 19 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5767 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const lineClamp = InAppNotificationConstants.NOTIFICATION_PREVIEW_LINE_CLAMP;
const jsx = Fragment.jsx;
const memoResult = react.memo(function ConjureTurnNotification(notification) {
  let tmp8Result;
  let tmpResult;
  notification = notification.notification;
  let stateFromStores1;
  let ref;
  let callback;
  const projectId = notification.projectId;
  const title = notification.title;
  let tmp = projectId;
  const body = notification.body;
  let obj = projectId(stateFromStores1[7]);
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  const items2 = [ConjureProjectStore, callback, ref];
  const items3 = [projectId];
  const obj2 = projectId(stateFromStores1[7]);
  stateFromStores1 = obj2.useStateFromStores(items2, () => {
    const obj = ConjureProjectStore;
    if (ConjureProjectStore.getGlobalSelectedProjectId() === projectId) {
      return true;
    } else {
      const guildId = SelectedGuildStore.getGuildId();
      const tmp5 = null != guildId && obj.getSelectedProjectId(guildId) === tmp && SelectedChannelStore.getChannelId() === StaticChannelRoute.CONJURE_PROJECT;
      return tmp5;
    }
  }, items3);
  const obj3 = projectId(stateFromStores1[8]);
  const handleDismissNotification = obj3.useInAppNotificationContext().handleDismissNotification;
  ref = handleDismissNotification.useRef(false);
  const items4 = [handleDismissNotification];
  callback = handleDismissNotification.useCallback((arg0) => {
    if (!ref.current) {
      tmp.current = true;
      handleDismissNotification(arg0);
    }
  }, items4);
  const items5 = [callback, stateFromStores1];
  const effect = handleDismissNotification.useEffect(() => {
    const tmp = stateFromStores1;
    if (tmp) {
      callback("project_opened");
    }
  }, items5);
  const items6 = [title];
  const memo = handleDismissNotification.useMemo(() => ({ type: "simple", text: title }), items6);
  const NotificationPressable = projectId(stateFromStores1[9]).NotificationPressable;
  if (null != stateFromStores) {
    const obj4 = { project: stateFromStores, size: "card" };
    tmp8Result = tmp8(title(tmp2[10]), obj4);
  } else {
    tmp8Result = tmp8(tmp(tmp2[10]).ConjureNewProjectIcon, { size: "card" });
  }
  ({ variant: tmpResult.getMessagePreviewTextVariant(), color: "text-subtle", lineClamp, children: body });
  const Text = tmp(tmp2[12]).Text;
  tmpResult = tmp(stateFromStores1[13]);
  return <NotificationPressable icon={tmp8Result} header={memo} onPress={function onPress() {
    callback("notification_clicked");
    openConjureHomeScreenDefault(projectId, { entryPoint: "deep_link" });
  }} notification={notification}>{null}</NotificationPressable>;
});
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureTurnNotification.tsx");

export default memoResult;
