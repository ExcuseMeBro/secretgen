// Secure random string generator
export function generateSecureRandom(length, charset) {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, byte => charset[byte % charset.length]).join('');
}

// Copy to clipboard utility
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    }
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
}

// Password strength calculation
export function calculatePasswordStrength(password) {
  if (!password) return { score: 0, label: 'No Password', entropy: 0 };
  
  const length = password.length;
  const charsetSize = getCharsetSize(password);
  const entropy = Math.log2(Math.pow(charsetSize, length));
  
  let score = 0;
  let label = 'Very Weak';
  
  // Length scoring
  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (length >= 16) score += 1;
  if (length >= 20) score += 1;
  
  // Character variety scoring
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;
  
  // Entropy bonus
  if (entropy >= 60) score += 2;
  else if (entropy >= 40) score += 1;
  
  // Determine label based on score
  if (score >= 8) label = 'Excellent';
  else if (score >= 6) label = 'Good';
  else if (score >= 4) label = 'Fair';
  else if (score >= 2) label = 'Weak';
  
  return {
    score: Math.min(score, 10),
    label,
    entropy: Math.round(entropy)
  };
}

function getCharsetSize(password) {
  let size = 0;
  if (/[a-z]/.test(password)) size += 26;
  if (/[A-Z]/.test(password)) size += 26;
  if (/[0-9]/.test(password)) size += 10;
  if (/[^a-zA-Z0-9]/.test(password)) size += 32; // Approximate symbol count
  return size;
}