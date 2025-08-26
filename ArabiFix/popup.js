// خريطة التحويل (انجليزي -> عربي)
const mapping = {
  'a': 'ش','b': 'لا','c': 'ؤ','d': 'ي','e': 'ث',
  'f': 'ب','g': 'ل','h': 'ا','i': 'ه','j': 'ت',
  'k': 'ن','l': 'م','m': 'ة','n': 'ى','o': 'خ',
  'p': 'ح','q': 'ض','r': 'ق','s': 'س','t': 'ف',
  'u': 'ع','v': 'ر','w': 'ص','x': 'ء','y': 'غ',
  'z': 'ئ',']': 'د','[': 'ج',';': 'ك',"'": 'ط',',': 'و','.': 'ز','/': 'ظ',
  'A': 'ش','B': 'لا','C': 'ؤ','D': 'ي','E': 'ث',
  'F': 'ب','G': 'ل','H': 'ا','I': 'ه','J': 'ت',
  'K': 'ن','L': 'م','M': 'ة','N': 'ى','O': 'خ',
  'P': 'ح','Q': 'ض','R': 'ق','S': 'س','T': 'ف',
  'U': 'ع','V': 'ر','W': 'ص','X':
  'ء','Y': 'غ','Z': 'ئ',
  '1': '١','2': '٢','3': '٣','4': '٤','5': '٥',
  '6': '٦','7': '٧','8': '٨','9': '٩','0': '٠',
  '`': 'ذ','~': 'ّ','-': '-','=': '='
  
};

function convert(text, reverse = false) {
  let result = '';
  for (let ch of text) {
    if (reverse) {
      // عربي → انجليزي
      let key = Object.keys(mapping).find(k => mapping[k] === ch);
      result += key ? key : ch;
    } else {
      // انجليزي → عربي
      result += mapping[ch.toLowerCase()] || ch;
    }
  }
  return result;
}

document.getElementById("convertBtn").addEventListener("click", () => {
  let input = document.getElementById("inputText").value;
  document.getElementById("outputText").value = convert(input);
});

document.getElementById("reverseBtn").addEventListener("click", () => {
  let input = document.getElementById("inputText").value;
  document.getElementById("outputText").value = convert(input, true);
});

document.getElementById("copyBtn").addEventListener("click", () => {
  let output = document.getElementById("outputText");
  output.select();
  document.execCommand("copy");

  // إظهار Toast
  let toast = document.getElementById("toast");
  toast.className = "show";
  setTimeout(() => toast.className = toast.className.replace("show", ""), 2000);
});
