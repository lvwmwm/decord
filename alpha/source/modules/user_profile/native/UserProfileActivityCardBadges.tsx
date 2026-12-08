// Module ID: 15697
// Function ID: 15698
// Name: UserProfileActivityCardBadges
// Dependencies: [19, 17, 21, 5573, 15698, 2]
// Exports: default

// Module 15697 (UserProfileActivityCardBadges)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileActivityCardBadges.tsx");

export default function UserProfileActivityCardBadges(activity) {
  let items3;
  activity = activity.activity;
  const style = activity.style;
  if (activity.type === activity(5573).ActivityTypes.PLAYING) {
    const items = [activity(15698).PartyBadge, activity(15698).TimestampBadge];
    items3 = items;
  } else if (activity.type === activity(5573).ActivityTypes.LISTENING) {
    const items1 = [activity(15698).TimestampBadge];
    items3 = items1;
  } else if (activity.type === activity(5573).ActivityTypes.WATCHING) {
    const items2 = [activity(15698).TimestampBadge, activity(15698).EpisodeBadge];
    items3 = items2;
  } else {
    items3 = [];
  }
  let tmp3 = null;
  if (0 !== items3.length) {
    tmp3 = <View style={style}>{items3.map((item, index) => jsx(item, { activity }, index))}</View>;
  }
  return tmp3;
};
