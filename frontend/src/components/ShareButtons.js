import React from 'react';
import './ShareButtons.css';

const ShareButtons = ({ url, title, description }) => {
  const shareUrl = url || window.location.href;
  const shareTitle = title || document.title;
  const shareDescription = description || '';

  const handleShare = (platform) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(shareTitle);
    const encodedDescription = encodeURIComponent(shareDescription);

    let shareLink = '';

    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
        break;
      case 'whatsapp':
        shareLink = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
        break;
      case 'pinterest':
        shareLink = `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case 'email':
        shareLink = `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`;
        break;
      default:
        return;
    }

    if (platform === 'email') {
      window.location.href = shareLink;
    } else {
      window.open(shareLink, '_blank', 'width=600,height=400');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="share-buttons">
      <h4>Share this:</h4>
      <div className="share-icons">
        <button
          onClick={() => handleShare('facebook')}
          className="share-btn facebook"
          title="Share on Facebook"
        >
          <i className="fab fa-facebook-f"></i>
        </button>
        <button
          onClick={() => handleShare('twitter')}
          className="share-btn twitter"
          title="Share on Twitter"
        >
          <i className="fab fa-twitter"></i>
        </button>
        <button
          onClick={() => handleShare('whatsapp')}
          className="share-btn whatsapp"
          title="Share on WhatsApp"
        >
          <i className="fab fa-whatsapp"></i>
        </button>
        <button
          onClick={() => handleShare('pinterest')}
          className="share-btn pinterest"
          title="Share on Pinterest"
        >
          <i className="fab fa-pinterest-p"></i>
        </button>
        <button
          onClick={() => handleShare('linkedin')}
          className="share-btn linkedin"
          title="Share on LinkedIn"
        >
          <i className="fab fa-linkedin-in"></i>
        </button>
        <button
          onClick={() => handleShare('email')}
          className="share-btn email"
          title="Share via Email"
        >
          <i className="fas fa-envelope"></i>
        </button>
        <button
          onClick={handleCopyLink}
          className="share-btn copy"
          title="Copy Link"
        >
          <i className="fas fa-link"></i>
        </button>
      </div>
    </div>
  );
};

export default ShareButtons;
