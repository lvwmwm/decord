// Module ID: 8907
// Function ID: 8908
// Dependencies: [8897, 5085, 8893, 8908]

// Module 8907
import normalizeColor from "normalizeColor" /* 8893 */;
import _mod8897 from "module_8897" /* 8897 */;
import _mod8908 from "module_8908" /* 8908 */;
import "module_5085";
import module_5085_mod from "module_5085" /* 5085 */;

let items1;
let module_5085;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5085.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5085.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5085.bool, spellCheck: module_5085.bool, autoFocus: module_5085.bool, allowFontScaling: module_5085.bool, maxFontSizeMultiplier: module_5085.number, editable: module_5085.bool, keyboardType: module_5085.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5085.oneOf(["default", "light", "dark"]), returnKeyType: module_5085.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5085.string, maxLength: module_5085.number, numberOfLines: module_5085.number, disableFullscreenUI: module_5085.bool, enablesReturnKeyAutomatically: module_5085.bool, multiline: module_5085.bool, textBreakStrategy: module_5085.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5085.func, onFocus: module_5085.func, onChange: module_5085.func, onChangeText: module_5085.func, onContentSizeChange: module_5085.func, onTextInput: module_5085.func, onEndEditing: module_5085.func, onSelectionChange: module_5085.func, onSubmitEditing: module_5085.func, onKeyPress: module_5085.func, onLayout: module_5085.func, onScroll: module_5085.func, placeholder: module_5085.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5085.bool, secureTextEntry: module_5085.bool, selectionColor: normalizeColor, selection: module_5085.shape(obj2), value: module_5085.string, defaultValue: module_5085.string, clearButtonMode: module_5085.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5085.bool, selectTextOnFocus: module_5085.bool, blurOnSubmit: module_5085.bool, style: _mod8908.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5085.string, inlineImagePadding: module_5085.number, rejectResponderTermination: module_5085.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5085.bool, contextMenuHidden: module_5085.bool, inputAccessoryViewID: module_5085.string, textContentType: module_5085.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5085.bool };
const module_8897 = Object.assign(_mod8897);
module_5085 = module_5085_mod;
obj2 = { start: module_5085.number.isRequired, end: module_5085.number };
module_5085 = module_5085_mod;
oneOfType = module_5085.oneOfType;
module_5085 = module_5085_mod;
items1 = [module_5085.oneOf(items), ];
module_5085 = module_5085_mod;
const arrayOf = module_5085.arrayOf;
module_5085 = module_5085_mod;
items1[1] = arrayOf(module_5085.oneOf(items));
module_5085 = module_5085_mod;

export default obj;
