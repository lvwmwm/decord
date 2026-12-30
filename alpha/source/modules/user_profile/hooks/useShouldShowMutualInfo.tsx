// Module ID: 12423
// Function ID: 12424
// Name: useShouldShowMutualInfo
// Dependencies: [1392, 504, 12422, 2]
// Exports: default, getShouldShowMutualInfo

// Module 12423 (useShouldShowMutualInfo)
import get_initialized from "get initialized" /* 504 */;
import useIsUserProfileObfuscatedDefault from "useIsUserProfileObfuscated" /* 12422 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/hooks/useShouldShowMutualInfo.tsx");

export default function useShouldShowMutualInfo(id) {
  let currentUser;
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  id = undefined;
  const tmp2 = useIsUserProfileObfuscatedDefault(id);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  return id !== id.id && !tmp2;
};
export function getShouldShowMutualInfo(user, id, isUserProfileObfuscated) {
  return id !== user.id && !isUserProfileObfuscated;
}
