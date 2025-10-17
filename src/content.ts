import { showToast } from './toast';

function scrapeAndSortListings(): void {
    console.log("Scraping listings...");
    // window.scrollTo(0,0); // reset back to top of page # TODO: remove this
    const listingsContainer = document.querySelector('.fitting-room-wrapper') as HTMLElement | null;
    if (!listingsContainer) {
        console.error("Listings container not found!");
        return;
    }

    const listings = Array.from(document.querySelectorAll('.carousel-listing-item')) as HTMLElement[];
    console.log(`Found ${listings.length} listings`);

    // Instead of cloning, store the original elements and their prices
    const sortedListings = listings.map((listing) => {
        const priceElement = listing.querySelector('[class^="Money-module__root"]') as HTMLElement | null;
        const priceText = priceElement ? (priceElement.innerText || '').trim() : 'N/A';
        const price = parseFloat(priceText.replace(/[^0-9.-]+/g, "")) || 0;

        return { element: listing, price: price } as { element: HTMLElement; price: number };
    });

    sortedListings.sort((a, b) => a.price - b.price);
    console.log('Sorted Data', sortedListings);

    try {
        // Reorder elements without clearing the container
        sortedListings.forEach((item) => {
            listingsContainer!.appendChild(item.element);
        });
        showToast('🔃 Listings sorted by price!', 3000, 'success');
    } catch (exc) {
        console.error('Error reordering listings:', exc);
        showToast('❌ Error sorting listings', 4000, 'error');
    }
}

function scrollToBottom(callback: () => void): void {
    let lastHeight = document.body.scrollHeight;
    console.log("Scrolling to bottom");
    console.log("lastHeight", lastHeight);
    const interval = setInterval(() => {
        window.scrollTo(0, document.body.scrollHeight); // Scrolls the window to the bottom of the page by setting vertical scroll position (y) to the total scrollable height
        const newHeight = document.body.scrollHeight;
        console.log("newHeight", newHeight);
        if (newHeight === lastHeight) {
            console.log("Reached bottom");
            clearInterval(interval);
            callback();
        } else{
            console.log("Scrolling");
            lastHeight = newHeight;
        }
    }, 300);
}

// Create a mutation observer to watch for new listings
function setupPaginationObserver() {
    const listingsContainer = document.querySelector('.fitting-room-wrapper');
    if (!listingsContainer) {
        console.error("Listings container not found!");
        return;
    }

    let isSorting = false;  // Add flag to prevent recursive sorting

    const observer = new MutationObserver((mutations: MutationRecord[]) => {
        // Skip if we're currently sorting
        if (isSorting) return;

        // Check if new listings were added
        const hasNewListings = mutations.some(mutation => 
            Array.from(mutation.addedNodes).some((node: Node) => 
                (node as HTMLElement).classList && (node as HTMLElement).classList.contains('carousel-listing-item')
            )
        );

        if (hasNewListings) {
            console.log("New listings detected, resorting...");
            isSorting = true;  // Set flag before sorting
            scrapeAndSortListings();
            setTimeout(() => {  // Reset flag after DOM updates are complete
                isSorting = false;
            }, 100);
        } 
    });

    // Configure and start the observer
    observer.observe(listingsContainer, {
        childList: true,
        subtree: true
    });
}

// Modify the message listener to setup the observer when sorting is first triggered
chrome.runtime.onMessage.addListener((request: { action?: string }, _sender, sendResponse) => {
    if (request.action === 'scrape') { 
        scrapeAndSortListings();
        setupPaginationObserver();  // Start watching for new items
        sendResponse({status: 'success'});
    }
});

// scrollToBottom(scrapeAndSortListings); 