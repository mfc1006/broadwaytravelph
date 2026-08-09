// Travel Tips Array
var r_text = [
    "Your passport is your most valuable travel document. Photocopy two (2) sets of your passport's biographic details and visa pages. Keep one copy inside your suitcase and another in your hand-carry luggage. Leave a copy at home for emergencies.",
    "Pack a set of extra clothing in your hand-carry luggage in case of flight or luggage delays. Never put jewelry or cash in your check-in luggage. Essential liquids must be in a clear re-sealable plastic bag, each item not exceeding 100mL.",
    "When packing, leave plenty of space for purchases. Excess baggage is very expensive. For security, do not accept packages from other people to avoid delays during security checks.",
    "Constant handling leaves marks on soft-sided luggage. A hard shell provides better protection. Label all bags inside and outside with complete name, address, and contact number. Always lock your luggage.",
    "When travelling, avoid calling home unless absolutely important. Overseas calls can be very costly. Use your mobile phone or payphone, and remember time differences so your calls don't come in the middle of the night.",
    "Crime is prevalent in big cities. Expect pickpockets and petty thieves. Don't walk alone after dark or away from well-lit streets. Don't carry more cash than needed. Use hotel safety deposit boxes for valuables.",
    "Per BSP regulations, travelers to/from the Philippines can bring PHP 50,000 or USD 10,000 or equivalent. Excess requires prior authorization from the BSP or must be declared before a customs officer.",
    "Many countries offer refund of purchase tax or VAT to foreign nationals. You must spend a minimum amount and prove you're a foreign national. Goods must be presented as you leave the country.",
    "All incoming passengers must complete the online eTravel declaration (https://etravel.gov.ph) within 72 hours prior to arriving. After registration, save a screenshot of the QR code for check-in.",
    "Punctuality must be strictly observed. Be at the airport at least 3 hours before departure. Listen attentively to your tour guide and follow departure times. Sleep early to avoid oversleeping and causing delays."
];

// Function to display a random tip
function showRandomTip() {
    var randomIndex = Math.floor(Math.random() * r_text.length);
    var tipContainer = document.getElementById('travel-tip-container');
    
    if (tipContainer) {
        tipContainer.innerHTML = '<p class="tip-text">💡 ' + r_text[randomIndex] + '</p>';
    } else {
        // Fallback: if container not found, try again after 500ms
        setTimeout(showRandomTip, 500);
    }
}

// Wait for page to fully load
window.addEventListener('load', function() {
    showRandomTip();
    // Change every 10 seconds
    setInterval(showRandomTip, 10000);
});