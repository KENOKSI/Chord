document.addEventListener('DOMContentLoaded', () => {
    
  
    const myMobileModal = document.getElementById('mobileModal');
    const myMenuToggleBtn = document.getElementById('menuToggle');
    const myCloseModalBtn = document.getElementById('closeModal');

    
    if (myMenuToggleBtn && myMobileModal && myCloseModalBtn) {
        
       
        myMenuToggleBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation(); 
            myMobileModal.style.setProperty('display', 'flex', 'important');
            document.body.style.overflow = 'hidden';
        });

    
        myCloseModalBtn.addEventListener('click', (event) => {
            event.preventDefault();
            myMobileModal.style.display = 'none';
            document.body.style.overflow = '';
        });

       
        myMobileModal.addEventListener('click', (event) => {
            if (event.target === myMobileModal) {
                myMobileModal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
});




document.addEventListener('DOMContentLoaded', () => {
    
  
    const myMobileModal = document.getElementById('mobileModal');
    const myMenuToggleBtn = document.getElementById('menuToggle');
    const myCloseModalBtn = document.getElementById('closeModal');

    if (myMenuToggleBtn && myMobileModal && myCloseModalBtn) {
        myMenuToggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            myMobileModal.style.setProperty('display', 'flex', 'important');
            document.body.style.overflow = 'hidden';
        });

        const closeNav = () => {
            myMobileModal.style.display = 'none';
            if (cartModal.style.display !== 'flex') document.body.style.overflow = '';
        };
        myCloseModalBtn.addEventListener('click', closeNav);
        myMobileModal.addEventListener('click', (e) => { if (e.target === myMobileModal) closeNav(); });
    }



    const cartModal = document.getElementById('cartModal');
    const openCartBtn = document.getElementById('cartBtn'); 
    const closeCartBtn = document.getElementById('closeCartModal');
    const cartCountSpan = document.getElementById('cartCount'); 
    const cartItemsList = document.getElementById('cartItemsList');
    const emptyCartText = document.getElementById('emptyCartText');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

  
    let cartStorage = [];

  
    if (openCartBtn && cartModal && closeCartBtn) {
        openCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });

        const closeCart = () => {
            cartModal.style.display = 'none';
            if (myMobileModal && myMobileModal.style.display !== 'flex') document.body.style.overflow = '';
        };
        closeCartBtn.addEventListener('click', closeCart);
        cartModal.addEventListener('click', (e) => { if (e.target === cartModal) closeCart(); });
    }

    
    
   
    const updateCartDOM = () => {
        
        const totalItems = cartStorage.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountSpan) cartCountSpan.textContent = totalItems;

        
        if (cartStorage.length === 0) {
            if (emptyCartText) emptyCartText.style.display = 'block';
            if (checkoutBtn) checkoutBtn.disabled = true;
            if (cartTotalPrice) cartTotalPrice.textContent = '0 ₽';
            
            const items = cartItemsList.querySelectorAll('.cart-item-row');
            items.forEach(el => el.remove());
            return;
        }

       
        if (emptyCartText) emptyCartText.style.display = 'none';
        if (checkoutBtn) checkoutBtn.disabled = false;

      
        const oldRows = cartItemsList.querySelectorAll('.cart-item-row');
        oldRows.forEach(el => el.remove());

        let totalSum = 0;

        
        cartStorage.forEach(product => {
            totalSum += product.price * product.quantity;

            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:8px 12px; border-radius:4px; color:#1e293b; font-family:sans-serif;";
            
            row.innerHTML = `
                <div style="flex:1; font-weight:500;">${product.title}</div>
                <div style="margin:0 15px; color:#64748b;">${product.quantity} шт.</div>
                <div style="font-weight:600; margin-right:15px;">${(product.price * product.quantity).toLocaleString()} ₽</div>
                <button class="delete-item-btn" data-id="${product.id}" style="background:none; border:none; color:#ef4444; font-weight:bold; cursor:pointer; font-size:16px;">&times;</button>
            `;
            cartItemsList.appendChild(row);
        });

        if (cartTotalPrice) cartTotalPrice.textContent = `${totalSum.toLocaleString()} ₽`;

        
        const deleteButtons = cartItemsList.querySelectorAll('.delete-item-btn');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idToRemove = e.target.getAttribute('data-id');
                cartStorage = cartStorage.filter(item => item.id !== idToRemove);
                updateCartDOM();
            });
        });
    };

    
    document.body.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('buy-btn')) {
            e.preventDefault();
            
            
            const productCard = e.target.closest('.product-card');
            if (!productCard) return;

            const id = productCard.getAttribute('data-id');
            const title = productCard.querySelector('.product-title').textContent;
            const price = parseInt(productCard.querySelector('.product-price').getAttribute('data-price'), 10);

            
            const existingProduct = cartStorage.find(item => item.id === id);

            if (existingProduct) {
               
                existingProduct.quantity += 1;
            } else {
               
                cartStorage.push({ id, title, price, quantity: 1 });
            }

            
            updateCartDOM();

            
            const originalText = e.target.textContent;
            e.target.textContent = 'В корзине! ✓';
            e.target.style.background = '#22c55e';
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.background = '';
            }, 1000);
        }
    });
});

    
    const searchInput = document.getElementById('searchInput');
    const productCards = document.querySelectorAll('.product-card');

    if (searchInput && productCards.length > 0) {
        
        
        const performSearch = () => {
           
            const query = searchInput.value.toLowerCase().trim();

            productCards.forEach(card => {
               
                const titleElement = card.querySelector('.product-title');
                if (!titleElement) return;

                const titleText = titleElement.textContent.toLowerCase();

                
                if (titleText.includes(query)) {
                    card.style.display = ''; 
                } else {
                    card.style.display = 'none'; 
                }
            });
        };

        
        searchInput.addEventListener('input', performensSearch);

       
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
    

    const myMobileModal = document.getElementById('mobileModal');
    const myMenuToggleBtn = document.getElementById('menuToggle');
    const myCloseModalBtn = document.getElementById('closeModal');

    if (myMenuToggleBtn && myMobileModal && myCloseModalBtn) {
        myMenuToggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            myMobileModal.style.setProperty('display', 'flex', 'important');
            document.body.style.overflow = 'hidden';
        });

        const closeNav = () => {
            myMobileModal.style.display = 'none';
            if (cartModal.style.display !== 'flex') document.body.style.overflow = '';
        };
        myCloseModalBtn.addEventListener('click', closeNav);
        myMobileModal.addEventListener('click', (e) => { if (e.target === myMobileModal) closeNav(); });
    }

    
    const cartModal = document.getElementById('cartModal');
    const openCartBtn = document.getElementById('cartBtn'); 
    const closeCartBtn = document.getElementById('closeCartModal');
    const cartCountSpan = document.getElementById('cartCount'); 
    const cartItemsList = document.getElementById('cartItemsList');
    const emptyCartText = document.getElementById('emptyCartText');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    
    let cartStorage = JSON.parse(localStorage.getItem('chord_cart')) || [];

    if (openCartBtn && cartModal && closeCartBtn) {
        openCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });

        const closeCart = () => {
            cartModal.style.display = 'none';
            if (myMobileModal && myMobileModal.style.display !== 'flex') document.body.style.overflow = '';
        };
        closeCartBtn.addEventListener('click', closeCart);
        cartModal.addEventListener('click', (e) => { if (e.target === cartModal) closeCart(); });
    }

    const updateCartDOM = () => {
        const totalItems = cartStorage.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountSpan) cartCountSpan.textContent = totalItems;

        
        localStorage.setItem('chord_cart', JSON.stringify(cartStorage));

        if (cartStorage.length === 0) {
            if (emptyCartText) emptyCartText.style.display = 'block';
            if (checkoutBtn) checkoutBtn.disabled = true;
            if (cartTotalPrice) cartTotalPrice.textContent = '0 ₽';
            const items = cartItemsList.querySelectorAll('.cart-item-row');
            items.forEach(el => el.remove());
            return;
        }

        if (emptyCartText) emptyCartText.style.display = 'none';
        if (checkoutBtn) checkoutBtn.disabled = false;

        const oldRows = cartItemsList.querySelectorAll('.cart-item-row');
        oldRows.forEach(el => el.remove());

        let totalSum = 0;

        cartStorage.forEach(product => {
            totalSum += product.price * product.quantity;
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:8px 12px; border-radius:4px; color:#1e293b; font-family:sans-serif; margin-bottom:8px;";
            row.innerHTML = `
                <div style="flex:1; font-weight:500;">${product.title}</div>
                <div style="margin:0 15px; color:#64748b;">${product.quantity} шт.</div>
                <div style="font-weight:600; margin-right:15px;">${(product.price * product.quantity).toLocaleString()} ₽</div>
                <button class="delete-item-btn" data-id="${product.id}" style="background:none; border:none; color:#ef4444; font-weight:bold; cursor:pointer; font-size:16px;">&times;</button>
            `;
            cartItemsList.appendChild(row);
        });

        if (cartTotalPrice) cartTotalPrice.textContent = `${totalSum.toLocaleString()} ₽`;

        const deleteButtons = cartItemsList.querySelectorAll('.delete-item-btn');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idToRemove = e.target.getAttribute('data-id');
                cartStorage = cartStorage.filter(item => item.id !== idToRemove);
                updateCartDOM();
            });
        });
    };
 
    updateCartDOM();

    document.body.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('buy-btn')) {
            e.preventDefault();
            const productCard = e.target.closest('.product-card');
            if (!productCard) return;

            const id = productCard.getAttribute('data-id');
            const title = productCard.querySelector('.product-title').textContent;
            const price = parseInt(productCard.querySelector('.product-price').getAttribute('data-price'), 10);
            const existingProduct = cartStorage.find(item => item.id === id);

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cartStorage.push({ id, title, price, quantity: 1 });
            }

            updateCartDOM();

            const originalText = e.target.textContent;
            e.target.textContent = 'В корзине! ✓';
            e.target.style.background = '#22c55e';
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.background = '';
            }, 1000);
        }
    });

    
    const searchInput = document.getElementById('searchInput');
    const productCards = document.querySelectorAll('.product-card');

    if (searchInput && productCards.length > 0) {
        const performSearch = () => {
            const query = searchInput.value.toLowerCase().trim();
            productCards.forEach(card => {
                const titleElement = card.querySelector('.product-title');
                if (!titleElement) return;
                const titleText = titleElement.textContent.toLowerCase();
                card.style.display = titleText.includes(query) ? '' : 'none';
            });
        };
        searchInput.addEventListener('input', performSearch);
    }

    
    const reviewForm = document.getElementById('reviewForm');
    const reviewNameNode = document.getElementById('reviewName');
    const reviewTextNode = document.getElementById('reviewText');
    const reviewsGridContainer = document.getElementById('reviewsGridContainer');

    
    let localReviews = JSON.parse(localStorage.getItem('chord_reviews')) || [];

    
    const renderReviewCard = (name, date, text) => {
        const card = document.createElement('div');
        card.className = 'review-card'; 
        card.innerHTML = `
            <h3>${name}</h3>
            <p class="review-date">${date}</p>
            <p class="review-text">${text}</p>
        `;
       
        if (reviewsGridContainer) {
            reviewsGridContainer.insertBefore(card, reviewsGridContainer.firstChild);
        }
    };

   
    if (reviewsGridContainer && localReviews.length > 0) {
    
        localReviews.forEach(rev => {
            renderReviewCard(rev.name, rev.date, rev.text);
        });
    }

    
    if (reviewForm && reviewNameNode && reviewTextNode && reviewsGridContainer) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            const nameValue = reviewNameNode.value.trim();
            const textValue = reviewTextNode.value.trim();

            if (!nameValue || !textValue) return;

           
            const today = new Date();
            const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
            const formattedDate = today.toLocaleDateString('ru-RU', dateOptions).replace(' г.', '');

           
            renderReviewCard(nameValue, formattedDate, textValue);

            
            localReviews.push({ name: nameValue, date: formattedDate, text: textValue });
            localStorage.setItem('chord_reviews', JSON.stringify(localReviews));

           
            reviewForm.reset();
        });
    }
});
