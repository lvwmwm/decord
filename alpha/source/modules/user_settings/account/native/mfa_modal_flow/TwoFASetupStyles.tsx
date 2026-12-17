// Module ID: 16954
// Function ID: 16955
// Name: TwoFASetupStyles
// Dependencies: [1071, 5315, 5931, 575, 2]

// Module 16954 (TwoFASetupStyles)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import createStyles_mod from "createStyles" /* 5315 */;
import TextStyles from "TextStyles" /* 5931 */;
import size from "module_2" /* 2 */;

let obj2;
const Fonts = Constants.Fonts;
let createStyles = createStyles_mod;
createStyles = createStyles.createStyles;
const obj = { text: { textAlign: "center", marginLeft: 20, marginRight: 20 }, modalHeader: obj2, modalBody: { color: nativeDefault.colors.TEXT_SUBTLE, marginTop: 8 } };
obj2 = {};
const merged = Object.assign(TextStyles(Fonts.DISPLAY_EXTRABOLD, nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, 24));
({ color: nativeDefault.colors.TEXT_SUBTLE, marginTop: 8 });
const styles = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/account/native/mfa_modal_flow/TwoFASetupStyles.tsx");

export const useTwoFASetupStyles = styles;
