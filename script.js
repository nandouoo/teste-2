const search = document.getElementById("search");
const products = document.querySelectorAll(".product");

search.addEventListener("keyup", () => {
    const value = search.value.toLowerCase();
    products.forEach(product => {
        product.style.display = product.innerText.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
});
