// Module ID: 16578
// Function ID: 16579
// Name: UserProfileEditorV2ContentTabPages
// Dependencies: [8774, 1113, 16579, 16594, 16598, 2]

// Module 16578 (UserProfileEditorV2ContentTabPages)
import intl2 from "intl" /* 1113 */;
import Constants from "Constants" /* 8774 */;
import UserProfileEditorV2MainPageDefault from "UserProfileEditorV2MainPage" /* 16579 */;
import UserProfileEditorV2WidgetsPageDefault from "UserProfileEditorV2WidgetsPage" /* 16594 */;
import UserProfileEditorV2WishlistPageDefault from "UserProfileEditorV2WishlistPage" /* 16598 */;
import size from "module_2" /* 2 */;

function renderLabel() {
  const intl = intl2.intl;
  return intl.string(intl2.t.LXw470);
}
const renderLabel2 = function renderLabel() {
  const intl = intl2.intl;
  return intl.string(intl2.t.laViwx);
};
const renderLabel3 = function renderLabel() {
  const intl = intl2.intl;
  return intl.string(intl2.t["7lZ31J"]);
};
const UserProfileSections = Constants.UserProfileSections;
const obj = {};
obj[UserProfileSections.MAIN] = { renderLabel, Page: UserProfileEditorV2MainPageDefault };
({ renderLabel, Page: UserProfileEditorV2MainPageDefault });
obj[UserProfileSections.WIDGETS] = { renderLabel: renderLabel2, Page: UserProfileEditorV2WidgetsPageDefault };
({ renderLabel: renderLabel2, Page: UserProfileEditorV2WidgetsPageDefault });
obj[UserProfileSections.WISHLIST] = { renderLabel: renderLabel3, Page: UserProfileEditorV2WishlistPageDefault };
({ renderLabel: renderLabel3, Page: UserProfileEditorV2WishlistPageDefault });
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentTabPages.tsx");

export const CONTENT_TAB_PAGES = obj;
