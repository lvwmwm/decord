// Module ID: 8903
// Function ID: 8904
// Dependencies: [8893, 5227, 8889, 8904]

// Module 8903
import normalizeColor from "normalizeColor" /* 8889 */;
import _mod8893 from "module_8893" /* 8893 */;
import _mod8904 from "module_8904" /* 8904 */;
import "module_5227";
import module_5227_mod from "module_5227" /* 5227 */;

let items1;
let module_5227;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5227.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5227.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5227.bool, spellCheck: module_5227.bool, autoFocus: module_5227.bool, allowFontScaling: module_5227.bool, maxFontSizeMultiplier: module_5227.number, editable: module_5227.bool, keyboardType: module_5227.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5227.oneOf(["default", "light", "dark"]), returnKeyType: module_5227.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5227.string, maxLength: module_5227.number, numberOfLines: module_5227.number, disableFullscreenUI: module_5227.bool, enablesReturnKeyAutomatically: module_5227.bool, multiline: module_5227.bool, textBreakStrategy: module_5227.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5227.func, onFocus: module_5227.func, onChange: module_5227.func, onChangeText: module_5227.func, onContentSizeChange: module_5227.func, onTextInput: module_5227.func, onEndEditing: module_5227.func, onSelectionChange: module_5227.func, onSubmitEditing: module_5227.func, onKeyPress: module_5227.func, onLayout: module_5227.func, onScroll: module_5227.func, placeholder: module_5227.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5227.bool, secureTextEntry: module_5227.bool, selectionColor: normalizeColor, selection: module_5227.shape(obj2), value: module_5227.string, defaultValue: module_5227.string, clearButtonMode: module_5227.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5227.bool, selectTextOnFocus: module_5227.bool, blurOnSubmit: module_5227.bool, style: _mod8904.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5227.string, inlineImagePadding: module_5227.number, rejectResponderTermination: module_5227.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5227.bool, contextMenuHidden: module_5227.bool, inputAccessoryViewID: module_5227.string, textContentType: module_5227.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5227.bool };
const module_8893 = Object.assign(_mod8893);
module_5227 = module_5227_mod;
obj2 = { start: module_5227.number.isRequired, end: module_5227.number };
module_5227 = module_5227_mod;
oneOfType = module_5227.oneOfType;
module_5227 = module_5227_mod;
items1 = [module_5227.oneOf(items), ];
module_5227 = module_5227_mod;
const arrayOf = module_5227.arrayOf;
module_5227 = module_5227_mod;
items1[1] = arrayOf(module_5227.oneOf(items));
module_5227 = module_5227_mod;

export default obj;
