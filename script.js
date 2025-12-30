document.addEventListener('DOMContentLoaded', () => {
    const telegramBtn = document.getElementById('telegramLink');
    const redirectText = document.querySelector('.redirect-text');

    // CONFIGURATION: Enter your specific Telegram Link here
    const TELEGRAM_URL = "https://t.me/+PQeFYwz_A0thMWQ1";
    
    // Set the link immediately on the button
    telegramBtn.href = TELEGRAM_URL;

    // Optional: Simulate the countdown text seen in the image
    let count = 3;
    const interval = setInterval(() => {
        count--;
        if (count > 0) {
            redirectText.innerText = `Redirecting in ${count}s...`;
        } else {
            redirectText.innerText = "Redirecting...";
            clearInterval(interval);
            
            // Track auto-redirect as Lead event
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead');
            }
            
            window.location.href = TELEGRAM_URL; 
        }
    }, 1000);

    // Track button click as Contact event
    telegramBtn.addEventListener('click', (e) => {
        console.log("User clicked Join Telegram");
        
        // Meta Pixel: Track button click
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Contact');
        }
    });
});
