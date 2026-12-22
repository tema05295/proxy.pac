function FindProxyForURL(url, host) {
  var list = [
    "185.148.106.104:80",
    "45.67.215.246:80",
    "185.148.106.189:80",
    "45.67.215.228:80",
    "45.67.215.168:80",
    "185.148.107.132:80",
    "185.148.105.47:80",
    "185.148.106.26:80",
    "31.12.75.212:80",
    "185.148.104.84:80"
  ];
  var i = Math.floor(Math.random() * list.length);
  var result = "PROXY " + list[i];
  for (var k = 0; k < list.length; k++) {
    if (k !== i) result += "; PROXY " + list[k];
  }
  return result;
}
