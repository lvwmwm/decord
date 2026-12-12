// Module ID: 8979
// Function ID: 8980
// Dependencies: [8969, 5284, 8965, 8980]

// Module 8979
import normalizeColor from "normalizeColor" /* 8965 */;
import _mod8969 from "module_8969" /* 8969 */;
import _mod8980 from "module_8980" /* 8980 */;
import "module_5284";
import module_5284_mod from "module_5284" /* 5284 */;

let items1;
let module_5284;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5284.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5284.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5284.bool, spellCheck: module_5284.bool, autoFocus: module_5284.bool, allowFontScaling: module_5284.bool, maxFontSizeMultiplier: module_5284.number, editable: module_5284.bool, keyboardType: module_5284.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5284.oneOf(["default", "light", "dark"]), returnKeyType: module_5284.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5284.string, maxLength: module_5284.number, numberOfLines: module_5284.number, disableFullscreenUI: module_5284.bool, enablesReturnKeyAutomatically: module_5284.bool, multiline: module_5284.bool, textBreakStrategy: module_5284.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5284.func, onFocus: module_5284.func, onChange: module_5284.func, onChangeText: module_5284.func, onContentSizeChange: module_5284.func, onTextInput: module_5284.func, onEndEditing: module_5284.func, onSelectionChange: module_5284.func, onSubmitEditing: module_5284.func, onKeyPress: module_5284.func, onLayout: module_5284.func, onScroll: module_5284.func, placeholder: module_5284.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5284.bool, secureTextEntry: module_5284.bool, selectionColor: normalizeColor, selection: module_5284.shape(obj2), value: module_5284.string, defaultValue: module_5284.string, clearButtonMode: module_5284.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5284.bool, selectTextOnFocus: module_5284.bool, blurOnSubmit: module_5284.bool, style: _mod8980.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5284.string, inlineImagePadding: module_5284.number, rejectResponderTermination: module_5284.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5284.bool, contextMenuHidden: module_5284.bool, inputAccessoryViewID: module_5284.string, textContentType: module_5284.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5284.bool };
const module_8969 = Object.assign(_mod8969);
module_5284 = module_5284_mod;
obj2 = { start: module_5284.number.isRequired, end: module_5284.number };
module_5284 = module_5284_mod;
oneOfType = module_5284.oneOfType;
module_5284 = module_5284_mod;
items1 = [module_5284.oneOf(items), ];
module_5284 = module_5284_mod;
const arrayOf = module_5284.arrayOf;
module_5284 = module_5284_mod;
items1[1] = arrayOf(module_5284.oneOf(items));
module_5284 = module_5284_mod;

export default obj;
