// Product Reviews JavaScript
document.addEventListener('DOMContentLoaded', function() {
  initializeReviewsSection();
});

function initializeReviewsSection() {
  // Initialize filter dropdown
  const filterBtn = document.querySelector('.filter-btn');
  const filterMenu = document.querySelector('.filter-menu');
  
  if (filterBtn && filterMenu) {
    filterBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      filterMenu.style.display = filterMenu.style.display === 'none' ? 'block' : 'none';
    });
    
    // Close filter menu when clicking outside
    document.addEventListener('click', function() {
      filterMenu.style.display = 'none';
    });
    
    filterMenu.addEventListener('click', function(e) {
      e.stopPropagation();
    });
    
    // Handle filter changes
    const filterCheckboxes = filterMenu.querySelectorAll('input[type="checkbox"]');
    filterCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', function() {
        applyFilters();
      });
    });
  }
  
  // Initialize sort dropdown
  const sortSelect = document.querySelector('#sort-reviews');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      sortReviews(this.value);
    });
  }
  
  // Initialize helpful buttons
  const helpfulBtns = document.querySelectorAll('.helpful-btn');
  helpfulBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const reviewId = this.dataset.reviewId;
      markAsHelpful(reviewId);
    });
  });
  
  // Check if Judge.me widget is loaded
  checkJudgeMeWidget();
  
  // Initialize write review button
  const writeReviewBtn = document.querySelector('.write-review-btn');
  if (writeReviewBtn) {
    writeReviewBtn.addEventListener('click', function() {
      // If Judge.me is installed, this will trigger their modal
      if (window.JUDGEME) {
        window.JUDGEME.api.modal('review', { product_id: this.dataset.productId });
      } else {
        // Fallback behavior
        showWriteReviewModal();
      }
    });
  }
  
  // Handle action buttons
  initializeActionButtons();
}

function checkJudgeMeWidget() {
  // Check if Judge.me widget is present
  const judgemeWidget = document.querySelector('#judgeme_product_reviews');
  const demoReviews = document.querySelector('.demo-reviews');
  
  if (judgemeWidget && demoReviews) {
    // Wait for Judge.me to load
    setTimeout(() => {
      const hasJudgeMeContent = judgemeWidget.querySelector('.jdgm-rev');
      if (!hasJudgeMeContent && !window.JUDGEME) {
        // Show demo reviews if Judge.me is not loaded
        demoReviews.style.display = 'block';
        judgemeWidget.style.display = 'none';
      }
    }, 2000);
  }
}

function applyFilters() {
  const filterMenu = document.querySelector('.filter-menu');
  const checkedFilters = [];
  
  filterMenu.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
    checkedFilters.push(checkbox.value);
  });
  
  // If Judge.me is loaded, use their API
  if (window.JUDGEME && window.JUDGEME.api) {
    window.JUDGEME.api.filterReviews(checkedFilters);
  } else {
    // Apply filters to demo reviews
    filterDemoReviews(checkedFilters);
  }
}

function filterDemoReviews(filters) {
  const reviews = document.querySelectorAll('.review-item');
  
  if (filters.length === 0) {
    reviews.forEach(review => review.style.display = 'block');
    return;
  }
  
  reviews.forEach(review => {
    let shouldShow = true;
    
    filters.forEach(filter => {
      if (filter >= '1' && filter <= '5') {
        // Rating filter
        const rating = review.querySelector('.review-rating span').textContent.length;
        if (rating !== parseInt(filter)) {
          shouldShow = false;
        }
      } else if (filter === 'verified') {
        // Verified filter
        if (!review.querySelector('.verified-badge')) {
          shouldShow = false;
        }
      } else if (filter === 'photos') {
        // Photos filter - demo doesn't have photos
        shouldShow = false;
      }
    });
    
    review.style.display = shouldShow ? 'block' : 'none';
  });
}

function sortReviews(sortType) {
  // If Judge.me is loaded, use their API
  if (window.JUDGEME && window.JUDGEME.api) {
    window.JUDGEME.api.sortReviews(sortType);
  } else {
    // Sort demo reviews
    sortDemoReviews(sortType);
  }
}

function sortDemoReviews(sortType) {
  const reviewsList = document.querySelector('.demo-reviews');
  const reviews = Array.from(reviewsList.querySelectorAll('.review-item'));
  
  reviews.sort((a, b) => {
    switch(sortType) {
      case 'recent':
        return getReviewDate(a) - getReviewDate(b);
      case 'oldest':
        return getReviewDate(b) - getReviewDate(a);
      case 'rating-high':
        return getReviewRating(b) - getReviewRating(a);
      case 'rating-low':
        return getReviewRating(a) - getReviewRating(b);
      default:
        return 0;
    }
  });
  
  // Re-append sorted reviews
  reviews.forEach(review => reviewsList.appendChild(review));
}

function getReviewDate(reviewElement) {
  const dateText = reviewElement.querySelector('.review-date').textContent;
  const daysAgo = parseInt(dateText.match(/\d+/)[0]);
  return daysAgo;
}

function getReviewRating(reviewElement) {
  return reviewElement.querySelector('.review-rating span').textContent.length;
}

function markAsHelpful(reviewId) {
  const btn = document.querySelector(`[data-review-id="${reviewId}"]`);
  if (btn) {
    const currentText = btn.querySelector('span').textContent;
    if (currentText === 'Helpful') {
      btn.querySelector('span').textContent = 'Marked as helpful';
      btn.classList.add('active');
    }
  }
}

function initializeActionButtons() {
  // Comment button
  document.querySelectorAll('.comment-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      showCommentModal();
    });
  });
  
  // Share button
  document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      shareReview();
    });
  });
  
  // Code button
  document.querySelectorAll('.code-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      showEmbedCode();
    });
  });
}

function showWriteReviewModal() {
  // Create a simple modal for writing reviews (fallback)
  const modal = document.createElement('div');
  modal.className = 'review-modal';
  modal.innerHTML = `
    <div class="review-modal-content">
      <div class="review-modal-header">
        <h3>Write a Review</h3>
        <button class="close-modal">&times;</button>
      </div>
      <div class="review-modal-body">
        <p>Please install the Judge.me app to enable review functionality.</p>
        <p>Visit the Shopify App Store to add Judge.me to your store.</p>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  modal.querySelector('.close-modal').addEventListener('click', function() {
    document.body.removeChild(modal);
  });
  
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}

function showCommentModal() {
  console.log('Comment functionality would open here');
}

function shareReview() {
  // Copy review link to clipboard
  const url = window.location.href + '#reviews';
  navigator.clipboard.writeText(url).then(() => {
    showToast('Review link copied to clipboard!');
  });
}

function showEmbedCode() {
  const embedCode = `<div class="judgeme-review-widget" data-product-id="${window.Shopify?.product?.id || 'PRODUCT_ID'}"></div>`;
  navigator.clipboard.writeText(embedCode).then(() => {
    showToast('Embed code copied to clipboard!');
  });
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #000;
    color: #fff;
    padding: 12px 20px;
    border-radius: 4px;
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    document.body.removeChild(toast);
  }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  .review-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }
  
  .review-modal-content {
    background: #fff;
    border-radius: 8px;
    padding: 24px;
    max-width: 500px;
    width: 90%;
  }
  
  .review-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }
  
  .review-modal-header h3 {
    margin: 0;
  }
  
  .close-modal {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #666;
  }
  
  .helpful-btn.active {
    background: #000;
    color: #fff;
    border-color: #000;
  }
`;
document.head.appendChild(style);
