const scrapeButton = document.getElementById('scrapeButton') as HTMLButtonElement | null;
if (scrapeButton) {
  scrapeButton.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTabId = tabs[0]?.id;
      if (activeTabId == null) return;
      chrome.scripting.executeScript(
        {
          target: { tabId: activeTabId },
          files: ['dist/content.js']
        },
        () => {
          chrome.tabs.sendMessage(activeTabId, { action: 'scrape' }, (response) => {
            console.log('Scrape initiated:', response?.status);
          });
        }
      );
    });
  });
}