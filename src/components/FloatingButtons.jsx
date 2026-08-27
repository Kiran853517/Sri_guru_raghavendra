import { Phone } from 'lucide-react'
import { siteConfig } from '../data/websiteData'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="27" height="27" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" fill="currentColor" />
      <path
        fill="#25d366"
        d="M10.8 8.9A9.8 9.8 0 0 1 25.2 22l-1.9 1.9-4.7-1.2a9.8 9.8 0 0 1-8.8-13.8Z"
      />
      <path
        fill="white"
        d="M12.1 10.6c.3-.4.7-.4 1-.2l1.6 1.2c.3.2.4.6.2.9l-.7 1.1c.7 1.4 1.8 2.5 3.2 3.2l1.1-.7c.3-.2.7-.1.9.2l1.2 1.6c.2.3.2.7-.2 1-1 .8-2.2 1-3.4.6-3.2-1.1-5.8-3.7-6.9-6.9-.4-1.2-.2-2.4.6-3.4Z"
      />
    </svg>
  )
}

export default function FloatingButtons() {
  return (
    <div className="floating-buttons">
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
      <a
        href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
        className="fab-call"
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>
    </div>
  )
}
