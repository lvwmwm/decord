// Module ID: 9055
// Function ID: 9056
// Dependencies: [9045, 5350, 9041, 9056]

// Module 9055
import normalizeColor from "normalizeColor" /* 9041 */;
import _mod9045 from "module_9045" /* 9045 */;
import _mod9056 from "module_9056" /* 9056 */;
import "module_5350";
import module_5350_mod from "module_5350" /* 5350 */;

let items1;
let module_5350;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5350.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5350.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5350.bool, spellCheck: module_5350.bool, autoFocus: module_5350.bool, allowFontScaling: module_5350.bool, maxFontSizeMultiplier: module_5350.number, editable: module_5350.bool, keyboardType: module_5350.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5350.oneOf(["default", "light", "dark"]), returnKeyType: module_5350.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5350.string, maxLength: module_5350.number, numberOfLines: module_5350.number, disableFullscreenUI: module_5350.bool, enablesReturnKeyAutomatically: module_5350.bool, multiline: module_5350.bool, textBreakStrategy: module_5350.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5350.func, onFocus: module_5350.func, onChange: module_5350.func, onChangeText: module_5350.func, onContentSizeChange: module_5350.func, onTextInput: module_5350.func, onEndEditing: module_5350.func, onSelectionChange: module_5350.func, onSubmitEditing: module_5350.func, onKeyPress: module_5350.func, onLayout: module_5350.func, onScroll: module_5350.func, placeholder: module_5350.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5350.bool, secureTextEntry: module_5350.bool, selectionColor: normalizeColor, selection: module_5350.shape(obj2), value: module_5350.string, defaultValue: module_5350.string, clearButtonMode: module_5350.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5350.bool, selectTextOnFocus: module_5350.bool, blurOnSubmit: module_5350.bool, style: _mod9056.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5350.string, inlineImagePadding: module_5350.number, rejectResponderTermination: module_5350.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5350.bool, contextMenuHidden: module_5350.bool, inputAccessoryViewID: module_5350.string, textContentType: module_5350.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5350.bool };
const module_9045 = Object.assign(_mod9045);
module_5350 = module_5350_mod;
obj2 = { start: module_5350.number.isRequired, end: module_5350.number };
module_5350 = module_5350_mod;
oneOfType = module_5350.oneOfType;
module_5350 = module_5350_mod;
items1 = [module_5350.oneOf(items), ];
module_5350 = module_5350_mod;
const arrayOf = module_5350.arrayOf;
module_5350 = module_5350_mod;
items1[1] = arrayOf(module_5350.oneOf(items));
module_5350 = module_5350_mod;

export default obj;
