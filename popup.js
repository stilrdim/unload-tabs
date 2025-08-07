document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector("button");

  btn.addEventListener("click", () => {
    browser.runtime.sendMessage({ action: "unloadTabs" })
      .then(() => window.close())
      .catch((err) => console.error("Error sending message: ", err))
  });
})
