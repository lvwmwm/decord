// Module ID: 20087
// Function ID: 20088
// Name: getTrackFriendsListViewedData
// Dependencies: [14129, 10020, 10018, 7641, 5340, 1071, 5226, 1410, 20088, 14130, 2]
// Exports: default

// Module 20087 (getTrackFriendsListViewedData)
import FlagUtils from "FlagUtils" /* 1410 */;
import UserSettings from "UserSettings" /* 5226 */;
import ContactSyncPersistedStore from "ContactSyncPersistedStore" /* 14129 */;
import ContactSyncUtils from "ContactSyncUtils" /* 14130 */;
import getFriendStatusCountsDefault from "getFriendStatusCounts" /* 20088 */;
import FriendSuggestionStore from "FriendSuggestionStore" /* 10020 */;
import GameRelationshipStore from "GameRelationshipStore" /* 10018 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7641 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
const useContactSyncStore = ContactSyncPersistedStore.useContactSyncStore;
({ PlatformTypes: metroImportAll, FriendDiscoveryFlags: c9 } = Constants);
const result = size.fileFinishedImporting("modules/app_analytics/track/friends_list_viewed/getTrackFriendsListViewedData.native.tsx");

export default function getTrackFriendsListViewedData() {
  let obj4;
  let upsellCTADismissed;
  const localAccount = ConnectedAccountsStore.getLocalAccount(metroImportAll.CONTACTS);
  const FriendDiscoverySettings = UserSettings.FriendDiscoverySettings;
  const setting = FriendDiscoverySettings.getSetting();
  const obj = FlagUtils;
  const hasFlagResult = obj.hasFlag(setting, constants2.FIND_BY_PHONE);
  const obj2 = FlagUtils;
  const hasFlagResult1 = obj2.hasFlag(setting, constants2.FIND_BY_EMAIL);
  const suggestionCount = FriendSuggestionStore.getSuggestionCount();
  const obj3 = { num_friends: RelationshipStore.getFriendCount(), num_outgoing_requests: RelationshipStore.getOutgoingCount(), num_incoming_requests: RelationshipStore.getPendingCount(), num_game_friends: GameRelationshipStore.getGameFriendCount(), num_game_outgoing_requests: GameRelationshipStore.getPendingOutgoingCount(), num_game_incoming_requests: GameRelationshipStore.getPendingIncomingCount(), num_suggestions: suggestionCount, was_dismissed: upsellCTADismissed, contact_sync_is_enabled: obj4.isContactSyncEnabled(localAccount), is_discoverable_email: hasFlagResult1, is_discoverable_phone: hasFlagResult };
  upsellCTADismissed = useContactSyncStore.getState().upsellCTADismissed;
  const merged = Object.assign(getFriendStatusCountsDefault());
  obj4 = ContactSyncUtils;
  return obj3;
};
