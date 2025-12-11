// ✅ DATOS DE 15 LIBROS 
const books = [
  {
    id: 1,
    title: "Cien años de soledad",
    author: "Gabriel García Márquez",
    category: "Ficción",
    price: 24.99,
    year: 1967,
    img: "https://www.excelsior.com.mx/media/inside-the-note/pictures/2024/11/25/cien_anos_de_soledad_1.jpg",
    desc: "La historia de la familia Buendía en el mítico pueblo de Macondo."
  },
  {
    id: 2,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Ciencia",
    price: 19.95,
    year: 2014,
    img: "https://d30a6s96kk7rhm.cloudfront.net/original/readings/978/009/959/9780099590088.jpg",
    desc: "Una breve historia de la humanidad desde la evolución hasta hoy."
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Autoayuda",
    price: 17.50,
    year: 2018,
    img: "https://m.media-amazon.com/images/I/81wgcld4wxL._SL1500_.jpg",
    desc: "Cómo crear hábitos buenos y romper los malos con pequeños cambios."
  },
  {
    id: 4,
    title: "El origen de las especies",
    author: "Charles Darwin",
    category: "Ciencia",
    price: 22.00,
    year: 1859,
    img: "https://th.bing.com/th/id/R.8a1ba5f94cc9ae782fa672d1eb9d0e76?rik=1Pwa59g1AothOA&riu=http%3a%2f%2f2.bp.blogspot.com%2f-PHhiaMGi31Q%2fU3ZgmCs74yI%2fAAAAAAAAGxs%2f5REB32BqXcI%2fs1600%2forigen-especies-charles-darwin.jpg&ehk=DfMO9Q2vVun3NVON3McGxPLIKqG5%2b4veIxj1Kqftzss%3d&risl=&pid=ImgRaw&r=0",
    desc: "La obra fundacional de la teoría de la evolución por selección natural."
  },
  {
    id: 5,
    title: "1984",
    author: "George Orwell",
    category: "Ficción",
    price: 15.99,
    year: 1949,
    img: "https://www.estudioenescarlata.com/media/img/portadas/_visd_0001JPG01MGM.jpg",
    desc: "Una distopía sobre la vigilancia estatal y la pérdida de libertad."
  },
  {
    id: 6,
    title: "Breve historia del tiempo",
    author: "Stephen Hawking",
    category: "Ciencia",
    price: 21.00,
    year: 1988,
    img: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1539358813i/42286901.jpg",
    desc: "Explora los misterios del universo para lectores no especializados."
  },
  {
    id: 7,
    title: "El principito",
    author: "Antoine de Saint-Exupéry",
    category: "Ficción",
    price: 12.99,
    year: 1943,
    img: "https://m.media-amazon.com/images/I/81yfsIOijJL._SL1500_.jpg",
    desc: "Una fábula poética sobre la amistad, el amor y la pérdida de la inocencia."
  },
  {
    id: 8,
    title: "Corrupcion.PE",
    author: "J.K. Rowling",
    category: "Historia",
    price: 18.50,
    year: 1997,
    img: "https://static.wixstatic.com/media/ad1a88_36bc00ae8d3a4c5fafe8683900824c94~mv2.jpg/v1/fill/w_1600,h_2560,al_c,q_90/ad1a88_36bc00ae8d3a4c5fafe8683900824c94~mv2.jpg",
    desc: "Corrupción.pe. Tiranía y robo en la Historia del Perú."
  },
  {
    id: 9,
    title: "El alquimista",
    author: "Paulo Coelho",
    category: "Ficción",
    price: 14.75,
    year: 1988,
    img: "https://m.media-amazon.com/images/I/71aFt4+OTOL._SL1500_.jpg",
    desc: "Una historia sobre perseguir tus sueños y escuchar tu corazón."
  },
  {
    id: 10,
    title: "Piense y hágase rico",
    author: "Napoleón Hill",
    category: "Autoayuda",
    price: 16.25,
    year: 1937,
    img: "https://th.bing.com/th/id/R.5e202f0eec22ea5af4db361d375e7ecc?rik=iga4pvj1XZR0Yg&pid=ImgRaw&r=0",
    desc: "Clásico sobre mentalidad, persistencia y creación de riqueza."
  },
  {
    id: 11,
    title: "Mi Lucha",
    author: "Adolfo Hitler",
    category: "Historia",
    price: 85.99,
    year: 1052,
    img: "https://librosccs.com/cdn/shop/files/Libro-Adolf-hitler-Usborne-Young-Reading_2.jpg?v=1730728356&width=713",
    desc: "Una introducción de la provocacion de la segunda guerra mundial."
  },
  {
    id: 12,
    title: "Crimen y castigo",
    author: "Fiódor Dostoyevski",
    category: "Ficción",
    price: 20.00,
    year: 1866,
    img: "https://assets-global.website-files.com/6034d7d1f3e0f52c50b2adee/6254541d8ae4df16d4e69bc8_6034d7d1f3e0f54529b2b1a1_Crimen-y-castigo-fiodor-dostoyevski-editorial-alma.jpeg",
    desc: "Un análisis psicológico profundo sobre la culpa y la redención."
  },
  {
    id: 13,
    title: "El poder del ahora",
    author: "Eckhart Tolle",
    category: "Autoayuda",
    price: 15.50,
    year: 1997,
    img: "https://www.mejoreslibros.top/wp-content/uploads/2020/09/El-Poder-del-Ahora-713x1024.jpg",
    desc: "Guía espiritual para vivir plenamente en el presente."
  },
  {
    id: 14,
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    category: "Ficción",
    price: 13.99,
    year: 1953,
    img: "https://mpd-biblio-covers.imgix.net/9780809051014.jpg",
    desc: "Una distopía donde los libros están prohibidos y los bomberos los queman."
  },
  {
    id: 15,
    title: "Los Hermanos Negros",
    author: "Cesar Vallejo",
    category: "Historia",
    price: 11.99,
    year: 1997,
    img: "https://d3ugyf2ht6aenh.cloudfront.net/stores/235/530/products/los-negos-11-f3e1a7c5f215b8965315277813487580-1024-1024.jpg",
    desc: "La historia sigue a Giorgio, un joven campesino de doce años que vive con su familia en un pequeño pueblo del valle de Verzasca."
  }
];

    // Estado
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let darkMode = localStorage.getItem('darkMode') === 'true';

    // DOM
    const bookContainer = document.getElementById('book-container');
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category');
    const priceFilter = document.getElementById('price');
    const yearFilter = document.getElementById('year');
    const priceValue = document.getElementById('price-value');
    const yearValue = document.getElementById('year-value');
    const themeToggle = document.getElementById('theme-toggle');
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const totalAmount = document.getElementById('total-amount');
    const cartCount = document.querySelector('.cart-count');

    // ✅ Función principal — renderiza los libros asegurándose de que las imágenes carguen
    function renderBooks(bookList) {
      bookContainer.innerHTML = '';
      if (bookList.length === 0) {
        bookContainer.innerHTML = `
          <p style="grid-column:1/-1; text-align:center; padding:3rem; font-size:1.3rem; color:var(--gray);">
             No se encontraron libros.
          </p>`;
        return;
      }

      bookList.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';

        // Usamos onError para fallback si falla la imagen
        card.innerHTML = `
          <div class="book-image">
            <img 
              src="${book.img}" 
              alt="${book.title}"
              onerror="this.src='https://static.vecteezy.com/system/resources/previews/022/098/049/non_2x/editable-icon-of-internet-error-connection-illustration-isolated-on-white-background-using-for-presentation-website-or-mobile-app-free-vector.jpg'"
            >
          </div>
          <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">por ${book.author}</p>
            <span class="book-category">${book.category}</span>
            <p class="book-desc">${book.desc}</p>
            <div class="book-footer">
              <span class="book-price">$${book.price.toFixed(2)}</span>
              <button class="btn-add" data-id="${book.id}">
                <i class="fas fa-plus"></i> Añadir
              </button>
            </div>
          </div>
        `;
        bookContainer.appendChild(card);
      });

      // Añadir eventos a los botones
      document.querySelectorAll('.btn-add').forEach(btn => {
        btn.onclick = function() {
          const id = parseInt(this.getAttribute('data-id'));
          addToCart(id);
        };
      });
    }

    function addToCart(bookId) {
      const book = books.find(b => b.id === bookId);
      if (!book) return;

      const existing = cart.find(item => item.id === bookId);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...book, quantity: 1 });
      }

      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      showToast(`"${book.title}" añadido al carrito`);
    }

    function updateCartCount() {
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      cartCount.textContent = count;
      cartCount.style.display = count > 0 ? 'block' : 'none';
    }

    function showToast(message) {
      const toast = document.createElement('div');
      toast.textContent = message;
      toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 6px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
      `;
      document.body.appendChild(toast);

      // Animar entrada
      setTimeout(() => {
        toast.style.transition = 'all 0.4s ease';
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
      }, 10);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 400);
      }, 2500);
    }

    function renderCart() {
      if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItems.innerHTML = '';
        totalAmount.textContent = '$0.00';
        return;
      }

      cartEmpty.style.display = 'none';
      let html = '';
      let total = 0;

      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
          <div class="cart-item">
            <img 
              src="${item.img}" 
              alt="${item.title}"
              onerror="this.src='https://via.placeholder.com/60x80/e0e0e0/999999?text=?'"
            >
            <div class="item-info">
              <div class="item-title">${item.title}</div>
              <div class="item-price">$${item.price.toFixed(2)}</div>
              <div class="item-qty">
                <button class="qty-btn dec" data-id="${item.id}">−</button>
                <span>${item.quantity}</span>
                <button class="qty-btn inc" data-id="${item.id}">+</button>
                <button class="qty-btn" style="background:#ff6b6b;color:white;margin-left:8px" data-id="${item.id}" data-remove>🗑️</button>
              </div>
            </div>
          </div>
        `;
      });

      cartItems.innerHTML = html;
      totalAmount.textContent = `$${total.toFixed(2)}`;

      // Eventos en carrito
      document.querySelectorAll('.dec').forEach(btn => {
        btn.onclick = () => updateQuantity(parseInt(btn.dataset.id), -1);
      });
      document.querySelectorAll('.inc').forEach(btn => {
        btn.onclick = () => updateQuantity(parseInt(btn.dataset.id), 1);
      });
      document.querySelectorAll('[data-remove]').forEach(btn => {
        btn.onclick = () => removeFromCart(parseInt(btn.dataset.id));
      });
    }

    function updateQuantity(id, change) {
      const item = cart.find(i => i.id === id);
      if (!item) return;

      item.quantity += change;
      if (item.quantity <= 0) {
        removeFromCart(id);
        return;
      }

      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
      updateCartCount();
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
      updateCartCount();
    }

    function applyFilters() {
      const term = searchInput.value.toLowerCase().trim();
      const cat = categoryFilter.value;
      const maxPrice = parseFloat(priceFilter.value);
      const minYear = parseInt(yearFilter.value);

      const filtered = books.filter(book => {
        const matchTitle = book.title.toLowerCase().includes(term);
        const matchAuthor = book.author.toLowerCase().includes(term);
        const matchCat = book.category.toLowerCase().includes(term);
        const bySearch = matchTitle || matchAuthor || matchCat;
        const byCat = !cat || book.category === cat;
        const byPrice = book.price <= maxPrice;
        const byYear = book.year >= minYear;

        return bySearch && byCat && byPrice && byYear;
      });

      renderBooks(filtered);
    }

    function setTheme(isDark) {
      document.body.classList.toggle('dark-mode', isDark);
      themeToggle.innerHTML = isDark 
        ? '<i class="fas fa-sun"></i> Modo Claro' 
        : '<i class="fas fa-moon"></i> Modo Oscuro';
      localStorage.setItem('darkMode', isDark);
    }

    // Eventos
    searchInput.addEventListener('input', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('input', () => {
      priceValue.textContent = `$${priceFilter.value}`;
      applyFilters();
    });
    yearFilter.addEventListener('input', () => {
      yearValue.textContent = `${yearFilter.value}+`;
      applyFilters();
    });
    themeToggle.addEventListener('click', () => {
      darkMode = !darkMode;
      setTheme(darkMode);
    });
    cartBtn.addEventListener('click', () => {
      renderCart();
      cartModal.style.display = 'flex';
    });
    closeCart.addEventListener('click', () => {
      cartModal.style.display = 'none';
    });
    window.addEventListener('click', e => {
      if (e.target === cartModal) cartModal.style.display = 'none';
    });

    // ✅ ¡INICIAR APP!
    setTheme(darkMode);
    renderBooks(books);
    updateCartCount();
    
    
