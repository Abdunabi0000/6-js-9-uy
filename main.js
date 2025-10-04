// elementlarni tanlash
const searchInput = document.querySelector('.car input');
const searchButton = document.querySelector('.car button');
const allProducts = document.querySelectorAll('.box, .box1, .box2, .box3, .box4, .box5, .box6, .box7, .box8, .box9, .box10, .box11');

// qidiruv funksiyasi
function searchProducts() {
  const searchValue = searchInput.value.toLowerCase().trim();

  allProducts.forEach(product => {
    const productName = product.querySelector('p').textContent.toLowerCase();

    if (productName.includes(searchValue)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// button bosilganda ishlaydi
searchButton.addEventListener('click', (e) => {
  e.preventDefault();
  searchProducts();
});

// Enter bosilganda ham ishlaydi
searchInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    searchProducts();
  }
});
