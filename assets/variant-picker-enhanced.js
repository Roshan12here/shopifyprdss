/**
 * Enhanced Variant Picker with Size Guide Support
 * Matches Figma design specifications for color swatches and size selection
 */

// Size Guide Modal Functionality
function openSizeGuide() {
  // Create modal if it doesn't exist
  let modal = document.getElementById('size-guide-modal');
  if (!modal) {
    modal = createSizeGuideModal();
    document.body.appendChild(modal);
  }
  
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  // Focus management for accessibility
  modal.querySelector('.size-guide-close').focus();
}

function closeSizeGuide() {
  const modal = document.getElementById('size-guide-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function createSizeGuideModal() {
  const modal = document.createElement('div');
  modal.id = 'size-guide-modal';
  modal.className = 'size-guide-modal';
  
  modal.innerHTML = `
    <div class="size-guide-content">
      <div class="size-guide-header">
        <h3>Size Guide</h3>
        <button class="size-guide-close" onclick="closeSizeGuide()" aria-label="Close size guide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="size-guide-body">
        <table class="size-chart">
          <thead>
            <tr>
              <th>Size</th>
              <th>Chest (inches)</th>
              <th>Waist (inches)</th>
              <th>Hip (inches)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>XS</td>
              <td>32-34</td>
              <td>24-26</td>
              <td>34-36</td>
            </tr>
            <tr>
              <td>S</td>
              <td>34-36</td>
              <td>26-28</td>
              <td>36-38</td>
            </tr>
            <tr>
              <td>M</td>
              <td>36-38</td>
              <td>28-30</td>
              <td>38-40</td>
            </tr>
            <tr>
              <td>L</td>
              <td>38-40</td>
              <td>30-32</td>
              <td>40-42</td>
            </tr>
            <tr>
              <td>XL</td>
              <td>40-42</td>
              <td>32-34</td>
              <td>42-44</td>
            </tr>
            <tr>
              <td>XXL</td>
              <td>42-44</td>
              <td>34-36</td>
              <td>44-46</td>
            </tr>
          </tbody>
        </table>
        <div class="size-guide-tips">
          <h4>Measuring Tips:</h4>
          <ul>
            <li>Measure over undergarments only</li>
            <li>Keep the measuring tape snug but not tight</li>
            <li>For best results, have someone else take your measurements</li>
          </ul>
        </div>
      </div>
    </div>
  `;
  
  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeSizeGuide();
    }
  });
  
  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeSizeGuide();
    }
  });
  
  return modal;
}

// Enhanced variant selection with visual feedback
document.addEventListener('DOMContentLoaded', function() {
  // Initialize variant selection enhancement
  enhanceVariantSelection();
  
  // Add smooth transitions to swatch values
  updateSwatchValues();
  
  // Initialize thumbnail gallery integration
  initializeThumbnailGallery();
});

function enhanceVariantSelection() {
  const variantPickers = document.querySelectorAll('variant-picker');
  
  variantPickers.forEach(picker => {
    const colorSwatches = picker.querySelectorAll('.variant-option--circular-swatches input[type="radio"]');
    const sizeButtons = picker.querySelectorAll('.variant-option--buttons:not(.variant-option--circular-swatches) input[type="radio"]');
    
    // Enhance color swatch interactions
    colorSwatches.forEach(swatch => {
      swatch.addEventListener('change', function() {
        updateSwatchValue(this);
        animateSelection(this.closest('label'));
      });
    });
    
    // Enhance size button interactions
    sizeButtons.forEach(button => {
      button.addEventListener('change', function() {
        animateSelection(this.closest('label'));
      });
    });
  });
}

function updateSwatchValue(swatchInput) {
  const swatchValue = swatchInput.closest('fieldset').querySelector('.variant-option__swatch-value');
  if (swatchValue) {
    swatchValue.textContent = swatchInput.value;
    swatchValue.style.opacity = '0';
    setTimeout(() => {
      swatchValue.style.opacity = '1';
    }, 100);
  }
}

function animateSelection(label) {
  // Add a subtle selection animation
  label.style.transform = 'scale(0.95)';
  setTimeout(() => {
    label.style.transform = '';
  }, 150);
}

function updateSwatchValues() {
  // Update swatch values on page load for selected swatches
  const selectedSwatches = document.querySelectorAll('.variant-option--circular-swatches input[type="radio"]:checked');
  selectedSwatches.forEach(swatch => {
    updateSwatchValue(swatch);
  });
}

// Thumbnail Gallery Integration
function initializeThumbnailGallery() {
  // Listen for variant changes to update thumbnails
  document.addEventListener('variantChanged', handleVariantChange);
  
  // Listen for thumbnail selections
  document.addEventListener('thumbnailSelected', handleThumbnailSelection);
  
  // Initialize thumbnail hover effects
  addThumbnailHoverEffects();
}

function handleVariantChange(event) {
  // Update thumbnail gallery when variant changes
  const { variantId, featuredMedia } = event.detail || {};
  
  if (featuredMedia) {
    updateMainImageFromVariant(featuredMedia);
  }
}

function handleThumbnailSelection(event) {
  // Handle when user selects a thumbnail
  const { thumbnailIndex, imageSrc, mediaId } = event.detail || {};
  
  // Add analytics or tracking here if needed
  console.log('Thumbnail selected:', { thumbnailIndex, imageSrc, mediaId });
  
  // Update any related UI elements
  updateRelatedUIElements(thumbnailIndex);
}

function updateMainImageFromVariant(featuredMedia) {
  // Update main image when variant changes
  const mainImages = document.querySelectorAll('[data-main-image]');
  
  mainImages.forEach(mainImage => {
    if (featuredMedia.src) {
      // Smooth transition
      mainImage.style.opacity = '0';
      
      setTimeout(() => {
        mainImage.src = featuredMedia.src;
        mainImage.alt = featuredMedia.alt || '';
        mainImage.style.opacity = '1';
      }, 150);
    }
  });
  
  // Update active thumbnail
  updateActiveThumbnail(featuredMedia.id);
}

function updateActiveThumbnail(mediaId) {
  // Update which thumbnail is active based on media ID
  const thumbnails = document.querySelectorAll('.product-thumbnail');
  
  thumbnails.forEach(thumbnail => {
    thumbnail.classList.remove('product-thumbnail--active');
    
    if (thumbnail.getAttribute('data-media-id') === mediaId.toString()) {
      thumbnail.classList.add('product-thumbnail--active');
    }
  });
}

function addThumbnailHoverEffects() {
  // Add smooth hover effects for thumbnails
  const thumbnails = document.querySelectorAll('.product-thumbnail');
  
  thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('mouseenter', function() {
      // Preload image for smooth transition
      const imageSrc = this.getAttribute('data-image-src');
      if (imageSrc) {
        const img = new Image();
        img.src = imageSrc;
      }
    });
  });
}

function updateRelatedUIElements(thumbnailIndex) {
  // Update any other UI elements that depend on selected image
  // This could include updating zoom functionality, etc.
  
  // Dispatch event for other components
  const imageChangeEvent = new CustomEvent('productImageChanged', {
    detail: { thumbnailIndex }
  });
  
  document.dispatchEvent(imageChangeEvent);
}

// Enhanced thumbnail selection with better UX
function selectThumbnailEnhanced(thumbnailButton, blockId) {
  // Check if already active to prevent unnecessary updates
  if (thumbnailButton.classList.contains('product-thumbnail--active')) {
    return;
  }
  
  // Remove active class from all thumbnails in this gallery
  const gallery = thumbnailButton.closest('.product-thumbnail-gallery');
  const thumbnails = gallery.querySelectorAll('.product-thumbnail');
  
  thumbnails.forEach(thumb => {
    thumb.classList.remove('product-thumbnail--active');
    thumb.style.transform = '';
  });
  
  // Add active class and animation to clicked thumbnail
  thumbnailButton.classList.add('product-thumbnail--active');
  thumbnailButton.style.transform = 'translateY(-2px) scale(1.02)';
  
  // Reset transform after animation
  setTimeout(() => {
    thumbnailButton.style.transform = 'translateY(-2px)';
  }, 200);
  
  // Update main image with loading state
  const mainImage = document.getElementById(`mainProductImage-${blockId}`);
  const newImageSrc = thumbnailButton.getAttribute('data-image-src');
  
  if (mainImage && newImageSrc) {
    // Add loading state
    mainImage.style.opacity = '0.7';
    mainImage.style.filter = 'blur(1px)';
    
    // Create new image element for smooth loading
    const newImg = new Image();
    newImg.onload = function() {
      mainImage.style.opacity = '0';
      
      setTimeout(() => {
        mainImage.src = newImageSrc;
        mainImage.style.filter = '';
        mainImage.style.opacity = '1';
      }, 100);
    };
    
    newImg.onerror = function() {
      // Reset on error
      mainImage.style.opacity = '1';
      mainImage.style.filter = '';
    };
    
    newImg.src = newImageSrc;
  }
  
  // Dispatch enhanced event
  const customEvent = new CustomEvent('thumbnailSelected', {
    detail: {
      thumbnailIndex: thumbnailButton.getAttribute('data-thumbnail-index'),
      imageSrc: newImageSrc,
      mediaId: thumbnailButton.getAttribute('data-media-id'),
      thumbnailElement: thumbnailButton
    }
  });
  
  document.dispatchEvent(customEvent);
}

// Make enhanced function available globally
window.selectThumbnail = selectThumbnailEnhanced;
