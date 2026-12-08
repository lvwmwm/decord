// Module ID: 8911
// Function ID: 8912
// Dependencies: [8901, 5230, 8897, 8912]

// Module 8911
import normalizeColor from "normalizeColor" /* 8897 */;
import _mod8901 from "module_8901" /* 8901 */;
import _mod8912 from "module_8912" /* 8912 */;
import "module_5230";
import module_5230_mod from "module_5230" /* 5230 */;

let items1;
let module_5230;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5230.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5230.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5230.bool, spellCheck: module_5230.bool, autoFocus: module_5230.bool, allowFontScaling: module_5230.bool, maxFontSizeMultiplier: module_5230.number, editable: module_5230.bool, keyboardType: module_5230.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5230.oneOf(["default", "light", "dark"]), returnKeyType: module_5230.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5230.string, maxLength: module_5230.number, numberOfLines: module_5230.number, disableFullscreenUI: module_5230.bool, enablesReturnKeyAutomatically: module_5230.bool, multiline: module_5230.bool, textBreakStrategy: module_5230.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5230.func, onFocus: module_5230.func, onChange: module_5230.func, onChangeText: module_5230.func, onContentSizeChange: module_5230.func, onTextInput: module_5230.func, onEndEditing: module_5230.func, onSelectionChange: module_5230.func, onSubmitEditing: module_5230.func, onKeyPress: module_5230.func, onLayout: module_5230.func, onScroll: module_5230.func, placeholder: module_5230.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5230.bool, secureTextEntry: module_5230.bool, selectionColor: normalizeColor, selection: module_5230.shape(obj2), value: module_5230.string, defaultValue: module_5230.string, clearButtonMode: module_5230.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5230.bool, selectTextOnFocus: module_5230.bool, blurOnSubmit: module_5230.bool, style: _mod8912.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5230.string, inlineImagePadding: module_5230.number, rejectResponderTermination: module_5230.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5230.bool, contextMenuHidden: module_5230.bool, inputAccessoryViewID: module_5230.string, textContentType: module_5230.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5230.bool };
const module_8901 = Object.assign(_mod8901);
module_5230 = module_5230_mod;
obj2 = { start: module_5230.number.isRequired, end: module_5230.number };
module_5230 = module_5230_mod;
oneOfType = module_5230.oneOfType;
module_5230 = module_5230_mod;
items1 = [module_5230.oneOf(items), ];
module_5230 = module_5230_mod;
const arrayOf = module_5230.arrayOf;
module_5230 = module_5230_mod;
items1[1] = arrayOf(module_5230.oneOf(items));
module_5230 = module_5230_mod;

export default obj;
