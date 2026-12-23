// Module ID: 9166
// Function ID: 9167
// Dependencies: [9156, 5558, 9152, 9167]

// Module 9166
import normalizeColor from "normalizeColor" /* 9152 */;
import _mod9156 from "module_9156" /* 9156 */;
import _mod9167 from "module_9167" /* 9167 */;
import "module_5558";
import module_5558_mod from "module_5558" /* 5558 */;

let items1;
let module_5558;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5558.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5558.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5558.bool, spellCheck: module_5558.bool, autoFocus: module_5558.bool, allowFontScaling: module_5558.bool, maxFontSizeMultiplier: module_5558.number, editable: module_5558.bool, keyboardType: module_5558.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5558.oneOf(["default", "light", "dark"]), returnKeyType: module_5558.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5558.string, maxLength: module_5558.number, numberOfLines: module_5558.number, disableFullscreenUI: module_5558.bool, enablesReturnKeyAutomatically: module_5558.bool, multiline: module_5558.bool, textBreakStrategy: module_5558.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5558.func, onFocus: module_5558.func, onChange: module_5558.func, onChangeText: module_5558.func, onContentSizeChange: module_5558.func, onTextInput: module_5558.func, onEndEditing: module_5558.func, onSelectionChange: module_5558.func, onSubmitEditing: module_5558.func, onKeyPress: module_5558.func, onLayout: module_5558.func, onScroll: module_5558.func, placeholder: module_5558.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5558.bool, secureTextEntry: module_5558.bool, selectionColor: normalizeColor, selection: module_5558.shape(obj2), value: module_5558.string, defaultValue: module_5558.string, clearButtonMode: module_5558.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5558.bool, selectTextOnFocus: module_5558.bool, blurOnSubmit: module_5558.bool, style: _mod9167.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5558.string, inlineImagePadding: module_5558.number, rejectResponderTermination: module_5558.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5558.bool, contextMenuHidden: module_5558.bool, inputAccessoryViewID: module_5558.string, textContentType: module_5558.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5558.bool };
const module_9156 = Object.assign(_mod9156);
module_5558 = module_5558_mod;
obj2 = { start: module_5558.number.isRequired, end: module_5558.number };
module_5558 = module_5558_mod;
oneOfType = module_5558.oneOfType;
module_5558 = module_5558_mod;
items1 = [module_5558.oneOf(items), ];
module_5558 = module_5558_mod;
const arrayOf = module_5558.arrayOf;
module_5558 = module_5558_mod;
items1[1] = arrayOf(module_5558.oneOf(items));
module_5558 = module_5558_mod;

export default obj;
