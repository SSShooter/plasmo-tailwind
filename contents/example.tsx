import type { PlasmoCSConfig } from "plasmo"
import { useEffect, useState } from "react"

import { Button } from "~components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~components/ui/card"

import "~style.css"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  all_frames: false
}

function ExampleOverlay() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentUrl, setCurrentUrl] = useState("")
  const [clickCount, setClickCount] = useState(0)

  useEffect(() => {
    setCurrentUrl(window.location.href)

    const handleRuntimeMessage = (
      message: any,
      sender: chrome.runtime.MessageSender,
      sendResponse: (response?: any) => void
    ) => {
      if (message.type === "RUN_EXAMPLE") {
        setIsVisible(true)
        sendResponse({ success: true })
      }
    }

    chrome.runtime.onMessage.addListener(handleRuntimeMessage)

    return () => {
      chrome.runtime.onMessage.removeListener(handleRuntimeMessage)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
  }

  const handleIncrement = () => {
    setClickCount(prev => prev + 1)
  }

  const getDomainFromUrl = (url: string) => {
    try {
      return new URL(url).hostname
    } catch {
      return "Unknown"
    }
  }

  if (!isVisible) {
    return null
  }

  return (
    <div className="plasmo-fixed plasmo-top-4 plasmo-right-4 plasmo-z-[10000] plasmo-w-80">
      <Card className="plasmo-shadow-2xl plasmo-border-0 plasmo-bg-white/95 plasmo-backdrop-blur-sm">
        <CardHeader className="plasmo-bg-gradient-to-r plasmo-from-purple-600 plasmo-to-blue-600 plasmo-text-white plasmo-rounded-t-lg plasmo-pb-3">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <CardTitle className="plasmo-flex plasmo-items-center plasmo-text-lg">
              <span className="plasmo-mr-2">🚀</span>
              Example Content Script
            </CardTitle>
            <Button
              onClick={handleClose}
              variant="ghost"
              size="sm"
              className="plasmo-text-white plasmo-hover:bg-white/20 plasmo-h-6 plasmo-w-6 plasmo-p-0">
              ✕
            </Button>
          </div>
        </CardHeader>
        <CardContent className="plasmo-p-4 plasmo-space-y-4">
          <div className="plasmo-space-y-2">
            <div className="plasmo-flex plasmo-items-center plasmo-text-sm">
              <span className="plasmo-mr-2">🌐</span>
              <span className="plasmo-font-medium">Current Domain:</span>
            </div>
            <div className="plasmo-pl-6 plasmo-text-sm plasmo-text-gray-600 plasmo-break-all">
              {getDomainFromUrl(currentUrl)}
            </div>
          </div>

          <div className="plasmo-space-y-2">
            <div className="plasmo-flex plasmo-items-center plasmo-text-sm">
              <span className="plasmo-mr-2">🎯</span>
              <span className="plasmo-font-medium">Click Counter:</span>
            </div>
            <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-pl-6">
              <span className="plasmo-text-2xl plasmo-font-bold plasmo-text-purple-600">
                {clickCount}
              </span>
              <Button
                onClick={handleIncrement}
                className="plasmo-bg-gradient-to-r plasmo-from-purple-600 plasmo-to-blue-600 plasmo-hover:from-purple-700 plasmo-hover:to-blue-700">
                <span className="plasmo-mr-1">+</span>
                Add
              </Button>
            </div>
          </div>

          <div className="plasmo-space-y-2">
            <div className="plasmo-flex plasmo-items-center plasmo-text-sm">
              <span className="plasmo-mr-2">⚡</span>
              <span className="plasmo-font-medium">Features:</span>
            </div>
            <div className="plasmo-pl-6 plasmo-space-y-2">
              <div className="plasmo-text-xs plasmo-text-gray-600">
                ✅ React Components
              </div>
              <div className="plasmo-text-xs plasmo-text-gray-600">
                ✅ Tailwind CSS
              </div>
              <div className="plasmo-text-xs plasmo-text-gray-600">
                ✅ shadcn/ui Components
              </div>
              <div className="plasmo-text-xs plasmo-text-gray-600">
                ✅ Chrome Messaging
              </div>
              <div className="plasmo-text-xs plasmo-text-gray-600">
                ✅ State Management
              </div>
            </div>
          </div>

          <div className="plasmo-pt-2 plasmo-border-t plasmo-border-gray-200">
            <p className="plasmo-text-xs plasmo-text-gray-500 plasmo-text-center">
              This is an example Content Script 🎉
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ExampleOverlay