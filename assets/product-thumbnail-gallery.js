/**
 * Product Thumbnail Gallery
 * Handles thumbnail clicks and main image updates
 */

// Global function for thumbnail selection
window.selectThumbnail = function(thumbnailButton, blockId) {
  console.log('selectThumbnail called', { thumbnailButton, blockId });
  
  if (!thumbnailButton) {
    console.error('No thumbnail button provided');
    return;
  }

  try {
    // Remove active class from all thumbnails
    const gallery = thumbnailButton.closest('.product-thumbnail-gallery');
    if (!gallery) {
      console.error('Could not find gallery container');
      return;
    }

    const thumbnails = gallery.querySelectorAll('.product-thumbnail');
    thumbnails.forEach(thumb => thumb.classList.remove('product-thumbnail--active'));
    
    // Add active class to clicked thumbnail
    thumbnailButton.classList.add('product-thumbnail--active');
    
    // Update main image - try multiple selectors
    let mainImage = null;
    
    if (blockId) {
      mainImage = document.getElementById(`mainProductImage-${blockId}`);
      console.log('Trying by ID:', `mainProductImage-${blockId}`, mainImage);
    }
    
    if (!mainImage) {
      mainImage = gallery.querySelector('[data-main-image]');
      console.log('Trying by data attribute:', mainImage);
    }
    
    if (!mainImage) {
      mainImage = gallery.querySelector('.product-main-image');
      console.log('Trying by class:', mainImage);
    }
    
    const newImageSrc = thumbnailButton.getAttribute('data-image-src');
    console.log('New image source:', newImageSrc);
    
    if (mainImage && newImageSrc) {
      // Smooth transition effect
      mainImage.style.transition = 'opacity 0.15s ease-in-out';
      mainImage.style.opacity = '0';
      
      setTimeout(() => {
        mainImage.src = newImageSrc;
        
        // Update srcset if it exists
        if (mainImage.hasAttribute('srcset')) {
          const srcsetSizes = [240, 352, 832, 1200, 1600];
          const baseUrl = newImageSrc.split('?')[0];
          const srcset = srcsetSizes.map(size => `${baseUrl}?width=${size} ${size}w`).join(', ');
          mainImage.srcset = srcset;
        }
        
        mainImage.style.opacity = '1';
        console.log('Image updated successfully');
      }, 150);
    } else {
      console.error('Could not update image', { 
        mainImage, 
        newImageSrc, 
        blockId,
        galleryFound: !!gallery 
      });
    }
    
    // Dispatch custom event for variant picker integration
    const customEvent = new CustomEvent('thumbnailSelected', {
      detail: {
        thumbnailIndex: thumbnailButton.getAttribute('data-thumbnail-index'),
        imageSrc: newImageSrc,
        mediaId: thumbnailButton.getAttribute('data-media-id')
      }
    });
    
    document.dispatchEvent(customEvent);
    
  } catch (error) {
    console.error('Error in selectThumbnail:', error);
  }
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThumbnailGallery);
} else {
  initThumbnailGallery();
}

function initThumbnailGallery() {
  console.log('Initializing product thumbnail gallery');
  
  // Add event delegation for thumbnail clicks
  document.addEventListener('click', function(e) {
    const thumbnail = e.target.closest('.product-thumbnail');
    if (thumbnail) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Thumbnail clicked via event delegation', thumbnail);
      
      const gallery = thumbnail.closest('.product-thumbnail-gallery');
      if (!gallery) {
        console.error('Gallery not found');
        return;
      }
      
      // Get block ID from the gallery or main image
      const mainImage = gallery.querySelector('[data-main-image]');
      let blockId = '';
      if (mainImage && mainImage.id) {
        blockId = mainImage.id.replace('mainProductImage-', '');
        console.log('Extracted blockId:', blockId);
      }
      
      window.selectThumbnail(thumbnail, blockId);
    }
  });
  
  console.log('Thumbnail gallery event listeners attached');
  
  // Log all thumbnails found
  const thumbnails = document.querySelectorAll('.product-thumbnail');
  console.log(`Found ${thumbnails.length} thumbnail buttons`);
  
  // Log main images found
  const mainImages = document.querySelectorAll('.product-main-image');
  console.log(`Found ${mainImages.length} main images`, mainImages);
}
