// Module ID: 8927
// Function ID: 8928
// Dependencies: [8917, 5244, 8913, 8928]

// Module 8927
import normalizeColor from "normalizeColor" /* 8913 */;
import _mod8917 from "module_8917" /* 8917 */;
import _mod8928 from "module_8928" /* 8928 */;
import "module_5244";
import module_5244_mod from "module_5244" /* 5244 */;

let items1;
let module_5244;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5244.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5244.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5244.bool, spellCheck: module_5244.bool, autoFocus: module_5244.bool, allowFontScaling: module_5244.bool, maxFontSizeMultiplier: module_5244.number, editable: module_5244.bool, keyboardType: module_5244.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5244.oneOf(["default", "light", "dark"]), returnKeyType: module_5244.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5244.string, maxLength: module_5244.number, numberOfLines: module_5244.number, disableFullscreenUI: module_5244.bool, enablesReturnKeyAutomatically: module_5244.bool, multiline: module_5244.bool, textBreakStrategy: module_5244.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5244.func, onFocus: module_5244.func, onChange: module_5244.func, onChangeText: module_5244.func, onContentSizeChange: module_5244.func, onTextInput: module_5244.func, onEndEditing: module_5244.func, onSelectionChange: module_5244.func, onSubmitEditing: module_5244.func, onKeyPress: module_5244.func, onLayout: module_5244.func, onScroll: module_5244.func, placeholder: module_5244.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5244.bool, secureTextEntry: module_5244.bool, selectionColor: normalizeColor, selection: module_5244.shape(obj2), value: module_5244.string, defaultValue: module_5244.string, clearButtonMode: module_5244.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5244.bool, selectTextOnFocus: module_5244.bool, blurOnSubmit: module_5244.bool, style: _mod8928.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5244.string, inlineImagePadding: module_5244.number, rejectResponderTermination: module_5244.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5244.bool, contextMenuHidden: module_5244.bool, inputAccessoryViewID: module_5244.string, textContentType: module_5244.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5244.bool };
const module_8917 = Object.assign(_mod8917);
module_5244 = module_5244_mod;
obj2 = { start: module_5244.number.isRequired, end: module_5244.number };
module_5244 = module_5244_mod;
oneOfType = module_5244.oneOfType;
module_5244 = module_5244_mod;
items1 = [module_5244.oneOf(items), ];
module_5244 = module_5244_mod;
const arrayOf = module_5244.arrayOf;
module_5244 = module_5244_mod;
items1[1] = arrayOf(module_5244.oneOf(items));
module_5244 = module_5244_mod;

export default obj;
