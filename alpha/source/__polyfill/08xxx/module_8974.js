// Module ID: 8974
// Function ID: 8975
// Dependencies: [8964, 5282, 8960, 8975]

// Module 8974
import normalizeColor from "normalizeColor" /* 8960 */;
import _mod8964 from "module_8964" /* 8964 */;
import _mod8975 from "module_8975" /* 8975 */;
import "module_5282";
import module_5282_mod from "module_5282" /* 5282 */;

let items1;
let module_5282;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5282.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5282.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5282.bool, spellCheck: module_5282.bool, autoFocus: module_5282.bool, allowFontScaling: module_5282.bool, maxFontSizeMultiplier: module_5282.number, editable: module_5282.bool, keyboardType: module_5282.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5282.oneOf(["default", "light", "dark"]), returnKeyType: module_5282.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5282.string, maxLength: module_5282.number, numberOfLines: module_5282.number, disableFullscreenUI: module_5282.bool, enablesReturnKeyAutomatically: module_5282.bool, multiline: module_5282.bool, textBreakStrategy: module_5282.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5282.func, onFocus: module_5282.func, onChange: module_5282.func, onChangeText: module_5282.func, onContentSizeChange: module_5282.func, onTextInput: module_5282.func, onEndEditing: module_5282.func, onSelectionChange: module_5282.func, onSubmitEditing: module_5282.func, onKeyPress: module_5282.func, onLayout: module_5282.func, onScroll: module_5282.func, placeholder: module_5282.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5282.bool, secureTextEntry: module_5282.bool, selectionColor: normalizeColor, selection: module_5282.shape(obj2), value: module_5282.string, defaultValue: module_5282.string, clearButtonMode: module_5282.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5282.bool, selectTextOnFocus: module_5282.bool, blurOnSubmit: module_5282.bool, style: _mod8975.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5282.string, inlineImagePadding: module_5282.number, rejectResponderTermination: module_5282.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5282.bool, contextMenuHidden: module_5282.bool, inputAccessoryViewID: module_5282.string, textContentType: module_5282.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5282.bool };
const module_8964 = Object.assign(_mod8964);
module_5282 = module_5282_mod;
obj2 = { start: module_5282.number.isRequired, end: module_5282.number };
module_5282 = module_5282_mod;
oneOfType = module_5282.oneOfType;
module_5282 = module_5282_mod;
items1 = [module_5282.oneOf(items), ];
module_5282 = module_5282_mod;
const arrayOf = module_5282.arrayOf;
module_5282 = module_5282_mod;
items1[1] = arrayOf(module_5282.oneOf(items));
module_5282 = module_5282_mod;

export default obj;
