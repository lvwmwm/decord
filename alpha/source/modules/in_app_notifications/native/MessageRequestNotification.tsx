// Module ID: 11953
// Function ID: 11954
// Name: MessageRequestNotification
// Dependencies: [19, 21, 1114, 11265, 5445, 11317, 1189, 11281, 2]
// Exports: default

// Module 11953 (MessageRequestNotification)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/in_app_notifications/native/MessageRequestNotification.tsx");

export default function MessageRequestInAppNotification(notification) {
  let intl;
  notification = notification.notification;
  const author = notification.author;
  const numMutualGuilds = notification.numMutualGuilds;
  const items = [author.username, numMutualGuilds];
  const memo = react.useMemo(() => {
    let intl;
    const obj = { type: "simple", text: intl.formatToPlainString(intl2.t.LeYU4d, obj2) };
    intl = intl2.intl;
    return obj;
  }, items);
  const callback = react.useCallback(() => {
    const obj = numMutualGuilds(dependencyMap[3]);
    obj.clearNotification();
    const obj2 = author(dependencyMap[4]);
    const rootNavigationRef = obj2.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.navigate("message-requests");
    }
  }, []);
  const NotificationPressable = author(11317).NotificationPressable;
  let obj2 = { user: author, size: author(1189).AvatarSizes.NORMAL, guildId: "backgroundColor" };
  const Avatar = author(1189).Avatar;
  ({ text: intl.string(author(1114).t["Bx4/Lf"]) });
  const SystemMessageText = author(11281).SystemMessageText;
  intl = author(1114).intl;
  return <NotificationPressable icon={null} header={memo} onPress={callback} notification={notification}>{null}</NotificationPressable>;
};
