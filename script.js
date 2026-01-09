// Simple interactivity for the Second Hand Store page
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Simple search functionality
    const searchInput = document.querySelector('.search-box input');
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            alert('Searching for: ' + this.value);
            this.value = '';
        }
    });
    
    // Cart icon click
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.addEventListener('click', function() {
        alert('Your cart has 3 items. Proceed to checkout?');
    });
    
    // Shop Now buttons
    const shopButtons = document.querySelectorAll('.shop-now-btn');
    shopButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productTitle = this.parentElement.querySelector('.product-title').textContent;
            alert('Added ' + productTitle + ' to your cart!');
            
            // Update cart count
            const cartCount = document.querySelector('.cart-count');
            let currentCount = parseInt(cartCount.textContent);
            cartCount.textContent = currentCount + 1;
        });
    });
    
    // Filter checkboxes
    const filterCheckboxes = document.querySelectorAll('.filter-options input');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.nextElementSibling.textContent;
            if (this.checked) {
                console.log('Filter applied: ' + label);
            } else {
                console.log('Filter removed: ' + label);
            }
        });
    });
});