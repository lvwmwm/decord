// Module ID: 9065
// Function ID: 9066
// Dependencies: [9055, 5355, 9051, 9066]

// Module 9065
import normalizeColor from "normalizeColor" /* 9051 */;
import _mod9055 from "module_9055" /* 9055 */;
import _mod9066 from "module_9066" /* 9066 */;
import "module_5355";
import module_5355_mod from "module_5355" /* 5355 */;

let items1;
let module_5355;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5355.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5355.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5355.bool, spellCheck: module_5355.bool, autoFocus: module_5355.bool, allowFontScaling: module_5355.bool, maxFontSizeMultiplier: module_5355.number, editable: module_5355.bool, keyboardType: module_5355.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5355.oneOf(["default", "light", "dark"]), returnKeyType: module_5355.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5355.string, maxLength: module_5355.number, numberOfLines: module_5355.number, disableFullscreenUI: module_5355.bool, enablesReturnKeyAutomatically: module_5355.bool, multiline: module_5355.bool, textBreakStrategy: module_5355.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5355.func, onFocus: module_5355.func, onChange: module_5355.func, onChangeText: module_5355.func, onContentSizeChange: module_5355.func, onTextInput: module_5355.func, onEndEditing: module_5355.func, onSelectionChange: module_5355.func, onSubmitEditing: module_5355.func, onKeyPress: module_5355.func, onLayout: module_5355.func, onScroll: module_5355.func, placeholder: module_5355.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5355.bool, secureTextEntry: module_5355.bool, selectionColor: normalizeColor, selection: module_5355.shape(obj2), value: module_5355.string, defaultValue: module_5355.string, clearButtonMode: module_5355.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5355.bool, selectTextOnFocus: module_5355.bool, blurOnSubmit: module_5355.bool, style: _mod9066.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5355.string, inlineImagePadding: module_5355.number, rejectResponderTermination: module_5355.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5355.bool, contextMenuHidden: module_5355.bool, inputAccessoryViewID: module_5355.string, textContentType: module_5355.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5355.bool };
const module_9055 = Object.assign(_mod9055);
module_5355 = module_5355_mod;
obj2 = { start: module_5355.number.isRequired, end: module_5355.number };
module_5355 = module_5355_mod;
oneOfType = module_5355.oneOfType;
module_5355 = module_5355_mod;
items1 = [module_5355.oneOf(items), ];
module_5355 = module_5355_mod;
const arrayOf = module_5355.arrayOf;
module_5355 = module_5355_mod;
items1[1] = arrayOf(module_5355.oneOf(items));
module_5355 = module_5355_mod;

export default obj;
