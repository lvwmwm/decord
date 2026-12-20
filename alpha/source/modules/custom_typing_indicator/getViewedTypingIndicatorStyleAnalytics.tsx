// Module ID: 13290
// Function ID: 13291
// Name: getViewedTypingIndicatorStyleAnalytics
// Dependencies: [1391, 13291, 12483, 2]
// Exports: default

// Module 13290 (getViewedTypingIndicatorStyleAnalytics)
import PremiumPerkGates from "PremiumPerkGates" /* 12483 */;
import CustomTypingIndicatorAnalytics from "CustomTypingIndicatorAnalytics" /* 13291 */;
import UserStore from "UserStore" /* 1391 */;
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
