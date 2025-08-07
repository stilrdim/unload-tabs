// Handle keyboard shortcut
browser.commands.onCommand.addListener((command) => {
  if (command === "unload-tabs") {
    unloadAllTabs();
  }
});

// Handle messages from popup
browser.runtime.onMessage.addListener((message) => {
  if (message.action === "unloadTabs") {
    unloadAllTabs()
  }
});

// The actual tab unloading function
async function unloadAllTabs() {
  try {
    const tabs = await browser.tabs.query({});
    console.log(`Found ${tabs.length} tabs.`);

    const results = await Promise.allSettled(
      tabs.filter(tab => !tab.active).map(tab =>
        browser.tabs.discard(tab.id)
      )
    );

    const successCount = results.filter(r => r.status === "fulfilled").length;
    console.log(`Successfully unloaded ${successCount} tabs`);
    return successCount;
  } catch (error) {
    console.error("Error in unloadAllTabs:", error);
    throw error;
  }
}