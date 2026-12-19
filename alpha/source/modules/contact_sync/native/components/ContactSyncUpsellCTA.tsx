// Module ID: 15544
// Function ID: 15545
// Name: ContactSyncUpsellCTA
// Dependencies: [19, 13956, 1071, 21, 5299, 575, 8320, 1259, 13953, 7773, 1114, 15545, 2]

// Module 15544 (ContactSyncUpsellCTA)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import ContactSyncModalActionCreators from "ContactSyncModalActionCreators" /* 13953 */;
import ContactSyncPersistedStore from "ContactSyncPersistedStore" /* 13956 */;
import AssetRegistryDefault from "AssetRegistry" /* 15545 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const dismissUpsellCTA = ContactSyncPersistedStore.dismissUpsellCTA;
({ AnalyticEvents: closure_4, AnalyticsSections: hasOwnProperty } = Constants);
const jsx = Fragment.jsx;
let obj = { container: obj2 };
obj2 = { padding: 12, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_7 = createStyles.createStyles(obj);
const memoResult = react.memo(function ContactSyncUpsellCTA(location) {
  location = location.location;
  const style = location.style;
  let tmp = closure_7();
  let items = [tmp.container, style];
  const FormCTA = location(8320).FormCTA;
  let intl = location(1114).intl;
  const intl2 = location(1114).intl;
  return <FormCTA onPress={function handleOpen() {
    let str2;
    let str = location;
    const obj = { type: hasOwnProperty.CONTACT_SYNC_MODAL, location: { page: str2 } };
    str2 = location;
    const track = AnalyticsUtilsDefault.track;
    const OPEN_MODAL = constants.OPEN_MODAL;
    AnalyticsUtilsDefault;
    if (location == null) {
      str2 = "Friends List Upsell";
    }
    track(OPEN_MODAL, obj);
    const openContactSyncModal = ContactSyncModalActionCreators.openContactSyncModal;
    ContactSyncModalActionCreators;
    if (str == null) {
      str = "Friends List Upsell";
    }
    openContactSyncModal({}, { page: str });
  }} onLongPress={function openDismissOption() {
    let intl;
    let items;
    const obj = { key: "ContactSyncUpsellLongPress", options: items, hasIcons: false };
    const tmp = location(dependencyMap[9]);
    const showSimpleActionSheet = tmp.showSimpleActionSheet;
    const obj2 = {
      label: intl.string(location(dependencyMap[10]).t.WAI6xu),
      onPress() {
        closure_1_3();
      }
    };
    intl = location(dependencyMap[10]).intl;
    items = [obj2];
    const result = showSimpleActionSheet(obj);
  }} style={items} iconSource={AssetRegistryDefault} title={intl.string(location(1114).t.T6Rfd9)} subtitle={intl2.string(location(1114).t.c6KIpg)} />;
});
let result = size.fileFinishedImporting("modules/contact_sync/native/components/ContactSyncUpsellCTA.tsx");

export default memoResult;
