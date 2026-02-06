// Registration form validation
document.getElementById('registrationForm')?.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if(name === "" || email === "" || password === ""){
        alert("Please fill in all fields.");
        return;
    }

    if(password.length < 6){
        alert("Password must be at least 6 characters long.");
        return;
    }

    alert(`Welcome, ${name}! Registration successful.`);

    // Save a cookie (simple)
    document.cookie = `username=${name}; max-age=86400; path=/`;
});

// Product search/filter
const searchInput = document.getElementById('searchInput');
const productContainer = document.getElementById('productContainer');

searchInput?.addEventListener('input', function() {
    const filter = searchInput.value.toLowerCase();
    const products = productContainer.getElementsByClassName('product-card');

    Array.from(products).forEach(product => {
        const title = product.querySelector('h3').textContent.toLowerCase();
        if(title.includes(filter)){
            product.style.display = '';
        } else {
            product.style.display = 'none';
        }
    });
});
