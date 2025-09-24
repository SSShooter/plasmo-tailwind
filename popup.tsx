import iconBase64 from "data-base64:~assets/icon.png"
import { useEffect, useState } from "react"

import { Storage } from "@plasmohq/storage"

import { Button } from "~components/ui/button"
import { t } from "~utils/i18n"

import "~style.css"

function IndexPopup() {
  const [currentUrl, setCurrentUrl] = useState("")
  const [loading, setLoading] = useState(true)
  const storage = new Storage()

  useEffect(() => {
    getCurrentPageInfo()
  }, [])

  const getCurrentPageInfo = async () => {
    try {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.url) {
          setCurrentUrl(tabs[0].url)
        }
        setLoading(false)
      })
    } catch (error) {
      console.error("获取页面信息失败:", error)
      setLoading(false)
    }
  }

  const openOptionsPage = () => {
    chrome.runtime.openOptionsPage()
  }

  const runExample = async () => {
    try {
      // 发送消息到 content script 运行示例功能
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.tabs.sendMessage(tabs[0].id, {
            type: "RUN_EXAMPLE"
          })
        }
      })

      // 延迟关闭popup
      setTimeout(() => {
        window.close()
      }, 500)
    } catch (error) {
      console.error("运行示例失败:", error)
    }
  }

  const getDomainFromUrl = (url: string) => {
    try {
      return new URL(url).hostname
    } catch {
      return url
    }
  }

  return (
    <div className="w-80 bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 头部区域 */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
        <div className="flex items-center mb-3">
          <img
            src={iconBase64}
            alt="Plasmo Starter"
            className="w-10 h-10 mr-3 rounded-lg shadow-lg"
          />
          <div>
            <h1 className="m-0 text-lg font-bold">{t("popupTitle")}</h1>
            <p className="m-0 text-sm text-purple-100">{t("popupSubtitle")}</p>
          </div>
        </div>

        {/* 欢迎信息 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl mr-3">🚀</span>
              <div>
                <div className="text-sm font-medium">{t("welcome")}</div>
                <div className="text-xs text-purple-100">
                  {t("starterTemplate")}
                </div>
              </div>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="p-4">
        {/* 当前页面信息 */}
        <div className="bg-white rounded-lg p-3 mb-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                <span className="text-blue-600 text-xs">🌐</span>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">
                  {t("currentPage")}
                </div>
                <div className="text-xs text-gray-500">
                  {loading ? "加载中..." : getDomainFromUrl(currentUrl)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 示例功能卡片 */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 mb-4 border border-green-200">
          <div className="flex items-center mb-2">
            <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center mr-2">
              <span className="text-green-600 text-xs">⚡</span>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800">
                {t("exampleFeature")}
              </div>
              <div className="text-xs text-gray-500">
                演示 Content Script 功能
              </div>
            </div>
          </div>
        </div>

        {/* 快速操作区域 */}
        <div className="space-y-2">
          <Button
            onClick={runExample}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            <span className="mr-2">🎯</span>
            <span>{t("runExample")}</span>
          </Button>

          <Button
            onClick={openOptionsPage}
            variant="outline"
            className="w-full border-gray-300 hover:bg-gray-50">
            <span className="mr-2">⚙️</span>
            <span>{t("openOptions")}</span>
          </Button>
        </div>

        {/* 底部提示 */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Built with Plasmo & Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  )
}

export default IndexPopup
