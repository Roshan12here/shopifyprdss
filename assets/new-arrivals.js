/**
 * New Arrivals Section JavaScript
 * Handles carousel navigation, wishlist functionality, and quick add
 */

class NewArrivals {
  constructor(container) {
    this.container = container;
    this.productsContainer = container.querySelector('[data-products-container]');
    this.prevButton = container.querySelector('.new-arrivals__arrow--prev');
    this.nextButton = container.querySelector('.new-arrivals__arrow--next');
    this.cards = container.querySelectorAll('.new-arrivals__card');
    
    this.currentIndex = 0;
    this.cardWidth = 280 + 24; // card width + gap
    this.visibleCards = this.getVisibleCards();
    
    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupWishlist();
    this.setupQuickAdd();
    this.setupColorFilters();
    this.setupResponsive();
    this.updateNavigationState();
  }

  getVisibleCards() {
    const containerWidth = this.container.offsetWidth;
    if (containerWidth < 480) return 1;
    if (containerWidth < 768) return 2;
    if (containerWidth < 1024) return 3;
    if (containerWidth < 1200) return 4;
    return 5;
  }

  setupNavigation() {
    if (!this.prevButton || !this.nextButton || !this.productsContainer) return;

    this.prevButton.addEventListener('click', () => this.scrollPrev());
    this.nextButton.addEventListener('click', () => this.scrollNext());

    // Touch/swipe support
    let startX = 0;
    let scrollLeft = 0;

    this.productsContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].pageX - this.productsContainer.offsetLeft;
      scrollLeft = this.productsContainer.scrollLeft;
    });

    this.productsContainer.addEventListener('touchmove', (e) => {
      if (!startX) return;
      e.preventDefault();
      const x = e.touches[0].pageX - this.productsContainer.offsetLeft;
      const walk = (x - startX) * 2;
      this.productsContainer.scrollLeft = scrollLeft - walk;
    });

    this.productsContainer.addEventListener('touchend', () => {
      startX = 0;
      this.updateNavigationState();
    });

    // Update navigation state on scroll
    this.productsContainer.addEventListener('scroll', () => {
      this.updateNavigationState();
    });
  }

  scrollPrev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.scrollToIndex(this.currentIndex);
    }
  }

  scrollNext() {
    const maxIndex = Math.max(0, this.cards.length - this.visibleCards);
    if (this.currentIndex < maxIndex) {
      this.currentIndex++;
      this.scrollToIndex(this.currentIndex);
    }
  }

  scrollToIndex(index) {
    const scrollPosition = index * this.cardWidth;
    this.productsContainer.scrollTo({
      left: scrollPosition,
      behavior: 'smooth'
    });
  }

  updateNavigationState() {
    if (!this.prevButton || !this.nextButton) return;

    const scrollLeft = this.productsContainer.scrollLeft;
    const maxScroll = this.productsContainer.scrollWidth - this.productsContainer.clientWidth;

    // Update current index based on scroll position
    this.currentIndex = Math.round(scrollLeft / this.cardWidth);

    // Update button states
    this.prevButton.disabled = scrollLeft <= 0;
    this.nextButton.disabled = scrollLeft >= maxScroll - 1;

    // Update button opacity
    this.prevButton.style.opacity = this.prevButton.disabled ? '0.5' : '1';
    this.nextButton.style.opacity = this.nextButton.disabled ? '0.5' : '1';
  }

  setupWishlist() {
    const wishlistButtons = this.container.querySelectorAll('.new-arrivals__heart');
    
    wishlistButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const productId = button.dataset.productId;
        this.toggleWishlist(button, productId);
      });
    });
  }

  toggleWishlist(button, productId) {
    // Toggle visual state
    button.classList.toggle('is-active');
    
    // Update heart icon color
    const svg = button.querySelector('svg path');
    if (button.classList.contains('is-active')) {
      svg.setAttribute('fill', '#e74c3c');
      svg.setAttribute('stroke', '#e74c3c');
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
    }

    // Here you would typically make an API call to add/remove from wishlist
    // For now, we'll just show a notification
    this.showNotification(
      button.classList.contains('is-active') 
        ? 'Added to wishlist' 
        : 'Removed from wishlist'
    );
  }

  setupQuickAdd() {
    const quickAddButtons = this.container.querySelectorAll('.new-arrivals__quick-add');
    
    quickAddButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const productId = button.dataset.productId;
        this.quickAddToCart(button, productId);
      });
    });
  }

  async quickAddToCart(button, productId) {
    const originalText = button.textContent;
    button.textContent = 'Adding...';
    button.disabled = true;

    try {
      // Here you would make an API call to add to cart
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      button.textContent = 'Added!';
      button.classList.add('success');
      
      this.showNotification('Product added to cart');
      
      // Reset button after 2 seconds
      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        button.classList.remove('success');
      }, 2000);
      
    } catch (error) {
      button.textContent = 'Error';
      button.classList.add('error');
      
      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        button.classList.remove('error');
      }, 2000);
    }
  }

  setupColorFilters() {
    const colorFilters = this.container.querySelector('[data-color-filters]');
    if (!colorFilters) return;

    const filterButtons = colorFilters.querySelectorAll('.new-arrivals__color-filter');
    
    filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('new-arrivals__color-filter--active'));
        
        // Add active class to clicked button
        button.classList.add('new-arrivals__color-filter--active');
        
        // Get selected color
        const selectedColor = button.dataset.color;
        
        // Filter products
        this.filterProductsByColor(selectedColor);
      });
    });
  }

  filterProductsByColor(selectedColor) {
    const cards = this.container.querySelectorAll('.new-arrivals__card[data-product-colors]');
    
    cards.forEach(card => {
      const productColors = card.dataset.productColors;
      
      if (selectedColor === 'all') {
        // Show all products
        card.classList.remove('hidden');
      } else {
        // Check if product has the selected color
        if (productColors && productColors.includes(selectedColor)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });

    // Update visible cards count and navigation after filtering
    setTimeout(() => {
      this.updateVisibleCardsAfterFilter();
      this.updateNavigationState();
    }, 300);
  }

  updateVisibleCardsAfterFilter() {
    const visibleCards = this.container.querySelectorAll('.new-arrivals__card:not(.hidden)');
    this.cards = visibleCards;
    
    // Reset scroll position when filtering
    this.currentIndex = 0;
    this.productsContainer.scrollTo({ left: 0, behavior: 'smooth' });
  }

  setupResponsive() {
    let resizeTimeout;
    
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.visibleCards = this.getVisibleCards();
        this.updateNavigationState();
      }, 250);
    });
  }

  showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'new-arrivals-notification';
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: '#333',
      color: 'white',
      padding: '12px 20px',
      borderRadius: '4px',
      fontSize: '14px',
      zIndex: '10000',
      opacity: '0',
      transform: 'translateY(-20px)',
      transition: 'all 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateY(0)';
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateY(-20px)';
      
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
}

// Initialize all new arrivals sections
document.addEventListener('DOMContentLoaded', () => {
  const newArrivalsContainers = document.querySelectorAll('.new-arrivals');
  
  newArrivalsContainers.forEach(container => {
    new NewArrivals(container);
  });
});

// Export for potential external use
export default NewArrivals;