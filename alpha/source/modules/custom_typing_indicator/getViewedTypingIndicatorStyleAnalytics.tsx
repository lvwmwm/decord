// Module ID: 13454
// Function ID: 13455
// Name: getViewedTypingIndicatorStyleAnalytics
// Dependencies: [1392, 13455, 12642, 2]
// Exports: default

// Module 13454 (getViewedTypingIndicatorStyleAnalytics)
import PremiumPerkGates from "PremiumPerkGates" /* 12642 */;
import CustomTypingIndicatorAnalytics from "CustomTypingIndicatorAnalytics" /* 13455 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/getViewedTypingIndicatorStyleAnalytics.tsx");

export default function getViewedTypingIndicatorStyleAnalytics(channel_id, style_owner_user_id, emojis) {
  let obj3;
  const obj = { channel_id: channel_id.id, channel_type: channel_id.type, style_owner_user_id, viewer_can_use_perk: obj3.canUseCustomTypingIndicator(UserStore.getCurrentUser()) };
  const obj2 = CustomTypingIndicatorAnalytics;
  const merged = Object.assign(obj2.getTypingIndicatorStyleAnalytics(emojis));
  obj3 = PremiumPerkGates;
  return obj;
};
