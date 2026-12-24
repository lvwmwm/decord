// Module ID: 16260
// Function ID: 16261
// Name: UserProfileActivityCardBadges
// Dependencies: [19, 17, 21, 5785, 16261, 2]
// Exports: default

// Module 16260 (UserProfileActivityCardBadges)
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
  if (activity.type === activity(5785).ActivityTypes.PLAYING) {
    const items = [activity(16261).PartyBadge, activity(16261).TimestampBadge];
    items3 = items;
  } else if (activity.type === activity(5785).ActivityTypes.LISTENING) {
    const items1 = [activity(16261).TimestampBadge];
    items3 = items1;
  } else if (activity.type === activity(5785).ActivityTypes.WATCHING) {
    const items2 = [activity(16261).TimestampBadge, activity(16261).EpisodeBadge];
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
