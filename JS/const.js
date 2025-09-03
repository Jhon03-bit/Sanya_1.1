// 📌 Lista de productos
const products = [
  { name: "Manzana", category: "Frutas", price: 3.5, description: "Fresca y jugosa", image: "IMG/PRODUCTOS/manzana.jpg" },
  { name: "Plátano", category: "Frutas", price: 2.0, description: "Energía natural", image: "IMG/PRODUCTOS/platano.jpg" },
  { name: "Zanahoria", category: "Verduras", price: 1.8, description: "Rica en vitamina A", image: "IMG/PRODUCTOS/zanahoria.jpg" },
  { name: "Quinua", category: "Granos", price: 6.5, description: "Super alimento andino", image: "IMG/PRODUCTOS/quinua.jpg" },
  { name: "Papa", category: "Tubérculos", price: 2.5, description: "Base de la comida peruana", image: "IMG/PRODUCTOS/papa.jpg" },
  { name: "Lentejas", category: "Semillas", price: 4.0, description: "Fuente de proteína vegetal", image: "IMG/PRODUCTOS/lentejas.jpg" },
  { name: "Nueces", category: "Frutos Secos", price: 12.0, description: "Saludables y energéticas", image: "IMG/PRODUCTOS/nueces.jpg" },
  { name: "Pollo", category: "Carnes", price: 9.0, description: "Proteína magra", image: "IMG/PRODUCTOS/pollo.jpg" },
  { name: "Croquetas para perro", category: "Canes", price: 15.0, description: "Alimento balanceado", image: "IMG/PRODUCTOS/croquetas.jpg" }
];

// 📌 Contenedor de categorías
const categoryContainer = document.getElementById("categoryButtons");

// Sacar categorías únicas
const categories = [...new Set(products.map(product => product.category))];

// Crear botón "Todos"
const allButton = document.createElement("button");
allButton.textContent = "Todos";
allButton.addEventListener("click", () => mostrarProductos());
categoryContainer.appendChild(allButton);

// Crear botones de categorías
categories.forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  button.addEventListener("click", () => mostrarProductos(category));
  categoryContainer.appendChild(button);
});

// 📌 Función para mostrar productos
function mostrarProductos(category) {
  const productGrid = document.getElementById("productGrid");
  productGrid.innerHTML = ""; // Limpiar grid

  const filtered = category
    ? products.filter(p => p.category === category)
    : products;

  filtered.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("product-item");
    item.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <p><strong>S/. ${p.price.toFixed(2)}</strong></p>
    `;
    productGrid.appendChild(item);
  });
}

// 📌 Mostrar todos al inicio
mostrarProductos();
