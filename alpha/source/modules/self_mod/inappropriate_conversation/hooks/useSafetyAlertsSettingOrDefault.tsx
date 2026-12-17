// Module ID: 11830
// Function ID: 11831
// Name: useSafetyAlertsSettingOrDefault
// Dependencies: [1234, 1391, 504, 8427, 11831, 2]
// Exports: useSafetyAlertsSettingOrDefault

// Module 11830 (useSafetyAlertsSettingOrDefault)
import get_initialized from "get initialized" /* 504 */;
import useUserIsTeen from "useUserIsTeen" /* 8427 */;
import InappropriateConversationsDefaultOn from "InappropriateConversationsDefaultOn" /* 11831 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/inappropriate_conversation/hooks/useSafetyAlertsSettingOrDefault.tsx");

export function useSafetyAlertsSettingOrDefault() {
  let settings;
  const currentUser = UserStore.getCurrentUser();
  const items = [UserSettingsProtoStore];
  const obj2 = get_initialized;
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const privacy = settings.settings.privacy;
    let flag;
    if (privacy != null) {
      if (privacy.inappropriateConversationWarnings != null) {
        flag = iter.value;
      }
    }
    if (flag == null) {
      flag = true;
    }
    return flag;
  });
  const obj3 = useUserIsTeen;
  let userIsTeen = obj3.useUserIsTeen();
  let tmp3 = !userIsTeen;
  const obj4 = InappropriateConversationsDefaultOn;
  if (userIsTeen) {
    tmp3 = !obj4.useIsEligibleForInappropriateConversationDefaultOn({ location: "useSafetyAlertsSettingOrDefault" });
  }
  let tmp4 = !tmp3;
  if (tmp3) {
    if (!userIsTeen) {
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      let flag = true;
      userIsTeen = true === isStaffResult;
    }
    if (userIsTeen) {
      userIsTeen = stateFromStores;
    }
    tmp4 = userIsTeen;
  }
  return tmp4;
}
