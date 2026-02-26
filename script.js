// Receiptify - Receipt Style Summary Generator

// Template configurations
const templates = {
    music: {
        label: 'Songs',
        storeName: 'RECEIPTIFY',
        address: '123 WRAPPED STREET',
        city: 'MUSIC CITY, MC 90210',
        phone: 'TEL: (555) TOP-TRACKS',
        thankYou: 'THANK YOU FOR LISTENING!',
        barcodePrefix: 'TOP5-MUSIC',
        itemPlaceholder: 'Song title',
        artistPlaceholder: 'Artist',
        priceRange: [0.99, 1.29]
    },
    movies: {
        label: 'Movies',
        storeName: 'FLIX RECEIPTS',
        address: '456 CINEMA BLVD',
        city: 'HOLLYWOOD, CA 90028',
        phone: 'TEL: (555) MOVIE-NIGHT',
        thankYou: 'THANKS FOR WATCHING!',
        barcodePrefix: 'TOP5-FILM',
        itemPlaceholder: 'Movie title',
        artistPlaceholder: 'Director',
        priceRange: [4.99, 19.99]
    },
    books: {
        label: 'Books',
        storeName: 'BOOK RECEIPTS',
        address: '789 LIBRARY LANE',
        city: 'READING, RG 12345',
        phone: 'TEL: (555) BEST-READS',
        thankYou: 'HAPPY READING!',
        barcodePrefix: 'TOP5-BOOK',
        itemPlaceholder: 'Book title',
        artistPlaceholder: 'Author',
        priceRange: [9.99, 29.99]
    },
    food: {
        label: 'Foods',
        storeName: 'TASTY RECEIPTS',
        address: '321 CUISINE AVE',
        city: 'FOODIE TOWN, FT 67890',
        phone: 'TEL: (555) YUMMY-EATS',
        thankYou: 'BON APPETIT!',
        barcodePrefix: 'TOP5-FOOD',
        itemPlaceholder: 'Food item',
        artistPlaceholder: 'Restaurant/Cuisine',
        priceRange: [5.99, 24.99]
    },
    games: {
        label: 'Games',
        storeName: 'GAME RECEIPTS',
        address: '555 PIXEL PLAZA',
        city: 'GAMER CITY, GC 11111',
        phone: 'TEL: (555) PLAY-MORE',
        thankYou: 'GAME ON!',
        barcodePrefix: 'TOP5-GAME',
        itemPlaceholder: 'Game title',
        artistPlaceholder: 'Developer',
        priceRange: [19.99, 69.99]
    }
};

let currentTemplate = 'music';
let generatedReceipt = false;

// DOM Elements
const templateBtns = document.querySelectorAll('.template-btn');
const categoryLabel = document.getElementById('category-label');
const itemInputs = document.querySelectorAll('.item-input');
const artistInputs = document.querySelectorAll('.artist-input');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const shareBtn = document.getElementById('share-btn');
const newBtn = document.getElementById('new-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateTemplate('music');
    setupEventListeners();
    generateOrderNumber();
});

function setupEventListeners() {
    // Template selection
    templateBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const template = btn.dataset.template;
            updateTemplate(template);
            
            // Update active state
            templateBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Generate button
    generateBtn.addEventListener('click', generateReceipt);

    // Download button
    downloadBtn.addEventListener('click', downloadReceipt);

    // Share button
    shareBtn.addEventListener('click', shareReceipt);

    // New button
    newBtn.addEventListener('click', createNew);
}

function updateTemplate(template) {
    currentTemplate = template;
    const config = templates[template];
    
    // Update label
    categoryLabel.textContent = config.label;
    
    // Update placeholders
    itemInputs.forEach(input => {
        input.placeholder = config.itemPlaceholder;
    });
    artistInputs.forEach(input => {
        input.placeholder = config.artistPlaceholder;
    });
}

function generateOrderNumber() {
    const orderNum = Math.floor(100000 + Math.random() * 900000);
    document.getElementById('order-num').textContent = orderNum;
}

function generateReceipt() {
    const config = templates[currentTemplate];
    const items = [];
    
    // Collect items
    for (let i = 1; i <= 5; i++) {
        const itemName = document.getElementById(`item${i}`).value.trim();
        const artistName = document.getElementById(`artist${i}`).value.trim();
        
        if (itemName) {
            items.push({
                name: itemName,
                artist: artistName,
                price: generatePrice(config.priceRange)
            });
        }
    }
    
    if (items.length === 0) {
        alert('Please enter at least one item!');
        return;
    }
    
    // Update receipt header
    const storeName = document.getElementById('store-name').value.trim() || config.storeName;
    document.getElementById('receipt-store').textContent = storeName;
    
    // Update receipt addresses
    const receiptHeader = document.querySelector('.receipt-header');
    receiptHeader.innerHTML = `
        <div class="receipt-store" id="receipt-store">${storeName}</div>
        <div class="receipt-address">${config.address}</div>
        <div class="receipt-address">${config.city}</div>
        <div class="receipt-phone">${config.phone}</div>
    `;
    
    // Update date and time
    const now = new Date();
    document.getElementById('receipt-date').textContent = now.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
    });
    document.getElementById('receipt-time').textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    
    // Update cashier name
    const username = document.getElementById('username').value.trim();
    document.getElementById('cashier-name').textContent = username || 'YOU';
    
    // Generate items HTML
    const itemsContainer = document.getElementById('receipt-items');
    itemsContainer.innerHTML = '';
    
    let subtotal = 0;
    
    items.forEach((item, index) => {
        subtotal += item.price;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'receipt-item';
        itemDiv.innerHTML = `
            <div class="item-name">${index + 1}. ${escapeHtml(item.name)} <span class="item-price">$${item.price.toFixed(2)}</span></div>
            ${item.artist ? `<div class="item-artist">${escapeHtml(item.artist)}</div>` : ''}
        `;
        itemsContainer.appendChild(itemDiv);
    });
    
    // Calculate totals
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    // Update footer
    document.querySelector('.thank-you').textContent = config.thankYou;
    document.getElementById('barcode-text').textContent = `${config.barcodePrefix}-${now.getFullYear()}`;
    
    // Animate receipt
    const receipt = document.getElementById('receipt');
    receipt.classList.remove('animate');
    void receipt.offsetWidth; // Trigger reflow
    receipt.classList.add('animate');
    
    // Scroll to receipt
    receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Enable buttons
    downloadBtn.disabled = false;
    shareBtn.disabled = false;
    generatedReceipt = true;
}

function generatePrice(range) {
    const [min, max] = range;
    return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

async function downloadReceipt() {
    const receipt = document.getElementById('receipt');
    
    try {
        const canvas = await html2canvas(receipt, {
            backgroundColor: '#f5f5f0',
            scale: 2,
            logging: false,
            useCORS: true
        });
        
        const link = document.createElement('a');
        link.download = `receiptify-${currentTemplate}-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    } catch (error) {
        console.error('Error generating image:', error);
        alert('Failed to download receipt. Please try again.');
    }
}

async function shareReceipt() {
    const receipt = document.getElementById('receipt');
    
    try {
        const canvas = await html2canvas(receipt, {
            backgroundColor: '#f5f5f0',
            scale: 2,
            logging: false,
            useCORS: true
        });
        
        canvas.toBlob(async (blob) => {
            const file = new File([blob], `receiptify-${currentTemplate}.png`, { type: 'image/png' });
            
            if (navigator.share && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: 'My Receiptify Top 5',
                    text: `Check out my top ${templates[currentTemplate].label.toLowerCase()}!`,
                    files: [file]
                });
            } else {
                // Fallback: copy to clipboard or download
                const item = new ClipboardItem({ 'image/png': blob });
                await navigator.clipboard.write([item]);
                alert('Receipt copied to clipboard! You can now paste it anywhere.');
            }
        }, 'image/png');
    } catch (error) {
        console.error('Error sharing:', error);
        // Fallback to download
        downloadReceipt();
    }
}

function createNew() {
    // Clear inputs
    itemInputs.forEach(input => input.value = '');
    artistInputs.forEach(input => input.value = '');
    document.getElementById('username').value = '';
    
    // Reset receipt
    const config = templates[currentTemplate];
    document.getElementById('receipt-store').textContent = config.storeName;
    document.getElementById('receipt-items').innerHTML = '';
    document.getElementById('subtotal').textContent = '$0.00';
    document.getElementById('tax').textContent = '$0.00';
    document.getElementById('total').textContent = '$0.00';
    
    // Generate new order number
    generateOrderNumber();
    
    // Disable buttons
    downloadBtn.disabled = true;
    shareBtn.disabled = true;
    generatedReceipt = false;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add some fun random price variations based on ranking
function generatePrice(range, rank) {
    const [min, max] = range;
    const basePrice = Math.random() * (max - min) + min;
    // Higher ranked items might "cost" more (more play time)
    const rankMultiplier = 1 + ((6 - rank) * 0.1);
    return Math.round(basePrice * rankMultiplier * 100) / 100;
}

// Override the original generatePrice
const originalGeneratePrice = generatePrice;
