'use client'

import { useState } from 'react'
import { ExternalLink, AlertCircle } from 'lucide-react'

export default function DonationWidget() {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Restoring Hope Clinic Givebutter campaign
  const givebutterId = 'gWEubx'

  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  const handleIframeError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  if (hasError) {
    return (
      <div className="w-full h-[750px] border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Unable to load donation form
          </h3>
          <p className="text-gray-500 mb-4">
            Please try refreshing the page or donate directly through our secure portal.
          </p>
          <a
            href={`https://givebutter.com/c/${givebutterId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Donate on Givebutter
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="relative h-[600px] w-full overflow-hidden rounded-2xl border border-gray-200 bg-white sm:h-[700px]">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
          <div className="text-center p-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mx-auto mb-4"></div>
            <p className="text-gray-500 text-sm sm:text-base">Loading donation form...</p>
          </div>
        </div>
      )}
      
      <iframe
        src={`https://givebutter.com/embed/c/${givebutterId}`}
        className="w-full h-full border-0"
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        title="Donation Form"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
        allow="payment"
      />
      </div>
      <a
        href={`https://givebutter.com/c/${givebutterId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-semibold text-blue-700 underline underline-offset-4"
      >
        Open the donation form in a new window
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}
