// फंक्शन: जब मार्केट के बटन पर क्लिक हो
function showMarket(marketName, clickedBtn) {
    // 1. सभी बटन्स से 'active' रंग हटा दें
    let allButtons = document.querySelectorAll('.market-btn');
    allButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // 2. जिस बटन पर क्लिक हुआ, उसे 'active' रंग दें
    clickedBtn.classList.add('active');

    // 3. गेसिंग वाला सेक्शन दिखाएं
    let guessingSection = document.getElementById('guessing-section');
    guessingSection.classList.remove('hidden');

    // 4. गेसिंग सेक्शन में मार्केट का नाम बदलें (Kalyan, Milan आदि)
    document.getElementById('market-title').innerText = marketName.toUpperCase() + ' GUESSING';

    // 5. (आगे चलकर यहाँ हम Firebase से उस मार्केट की पोस्ट्स मंगवाएंगे)
    // फिलहाल यह डेमो है, इसलिए टेक्स्ट बदल जाएगा
    let postContent = document.querySelector('.post-content p');
    if (marketName === 'kalyan') {
        postContent.innerHTML = "<strong>Final Ank:</strong> 7<br><strong>Jodi:</strong> 29, 47, 63";
    } else if (marketName === 'milan') {
        postContent.innerHTML = "<strong>Final Ank:</strong> 3<br><strong>Jodi:</strong> 18, 56, 72";
    } else {
        postContent.innerHTML = "इस मार्केट की गेसिंग जल्द अपडेट होगी...";
    }
}