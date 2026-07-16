let ele = document.getElementById("abc");
function changeTheme() {
  let theme = ele.Theme("href");
  if (theme == "dark.css") {
    ele.Theme("href", "light.css");
  } else {
    ele.Theme("href", "dark.css");
  }
}
