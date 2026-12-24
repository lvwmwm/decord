// Module ID: 8202
// Function ID: 8203
// Name: getSteamFriendRequestNote
// Dependencies: [32, 1071, 8197, 1114, 5141, 2]
// Exports: default

// Module 8202 (getSteamFriendRequestNote)
import intl2 from "intl" /* 1114 */;
import _modDef5141 from "module_5141" /* 5141 */;
import RelationshipConstants from "RelationshipConstants" /* 8197 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
({ PlatformTypes: closure_4, RelationshipTypes: hasOwnProperty } = Constants);
const MAX_NOTE_LENGTH = RelationshipConstants.MAX_NOTE_LENGTH;
const result = size.fileFinishedImporting("modules/people/getSteamFriendRequestNote.tsx");

export default function getSteamFriendRequestNote(arg0) {
  let _location;
  let accounts;
  let relationshipType;
  let steamAccountId;
  let type;
  ({ location: _location, steamAccountId, relationshipType, type, accounts } = arg0);
  if (null != steamAccountId) {
    if ("add_friend_steam_modal" === _location) {
      if (null == type) {
        if (relationshipType === hasOwnProperty.NONE) {
          const found = accounts.filter((type) => type.type === constants.STEAM && !type.revoked);
          if (1 === found.length) {
            const first = _slicedToArray(found, 1)[0];
            if (first.id === steamAccountId) {
              if (typeof first.name === "string") {
                const str3 = first.name;
                if (0 !== str3.trim().length) {
                  const str4 = first.name;
                  const str6 = str4.replace(/\s+/g, " ");
                  const trimmed = str6.trim();
                  const intl = intl2.intl;
                  const obj = { name: trimmed };
                  const formatToPlainStringResult = intl.formatToPlainString(_modDef5141.WP1h68, obj);
                  let tmp3;
                  if (formatToPlainStringResult.length <= MAX_NOTE_LENGTH) {
                    tmp3 = formatToPlainStringResult;
                  }
                  return tmp3;
                }
              }
            }
          }
        }
      }
    }
  }
};
