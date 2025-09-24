import { useEffect, useState } from "react"

import { Storage } from "@plasmohq/storage"

import { Button } from "~components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~components/ui/card"
import { Checkbox } from "~components/ui/checkbox"
import { Input } from "~components/ui/input"
import { Label } from "~components/ui/label"
import { RadioGroup, RadioGroupItem } from "~components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "~components/ui/select"
import { t } from "~utils/i18n"

import "~style.css"

interface UserSettings {
  theme: "light" | "dark" | "auto"
  language: "en" | "zh-CN" | "auto"
  notifications: boolean
  exampleText: string
}

function OptionsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    theme: "auto",
    language: "auto",
    notifications: true,
    exampleText: ""
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const storage = new Storage()

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const userSettings = await storage.get<UserSettings>("userSettings")
      if (userSettings) {
        setSettings(userSettings)
      }
    } catch (error) {
      console.error("加载设置失败:", error)
    }
  }

  const saveSettings = async () => {
    try {
      setSaving(true)
      await storage.set("userSettings", settings)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (error) {
      console.error("保存设置失败:", error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          {t("optionsTitle")}
        </h1>
        <p className="text-gray-600 mt-2">配置你的扩展设置和偏好</p>
      </div>

      <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-t-lg">
          <CardTitle className="flex items-center">
            <span className="mr-2">⚙️</span>
            {t("generalSettings")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <div className="space-y-3">
            <Label className="text-base font-medium flex items-center">
              <span className="mr-2">🎨</span>
              {t("theme")}
            </Label>
            <RadioGroup
              value={settings.theme}
              onValueChange={(value) => setSettings({...settings, theme: value as "light" | "dark" | "auto"})}
              className="flex space-x-6">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="light" id="light" />
                <Label htmlFor="light" className="cursor-pointer">
                  ☀️ {t("light")}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dark" id="dark" />
                <Label htmlFor="dark" className="cursor-pointer">
                  🌙 {t("dark")}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="auto" id="auto" />
                <Label htmlFor="auto" className="cursor-pointer">
                  🔄 {t("auto")}
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium flex items-center">
              <span className="mr-2">🌍</span>
              {t("language")}
            </Label>
            <Select value={settings.language} onValueChange={(value) => setSettings({...settings, language: value as "en" | "zh-CN" | "auto"})}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">🔄 自动检测</SelectItem>
                <SelectItem value="en">🇺🇸 English</SelectItem>
                <SelectItem value="zh-CN">🇨🇳 中文</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium flex items-center">
              <span className="mr-2">🔔</span>
              {t("notifications")}
            </Label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="notifications"
                checked={settings.notifications}
                onCheckedChange={(checked) => setSettings({...settings, notifications: !!checked})}
              />
              <Label htmlFor="notifications" className="cursor-pointer">
                {t("enableNotifications")}
              </Label>
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="example-text" className="text-base font-medium flex items-center">
              <span className="mr-2">📝</span>
              示例文本设置
            </Label>
            <Input
              id="example-text"
              type="text"
              value={settings.exampleText}
              onChange={(e) => setSettings({...settings, exampleText: e.target.value})}
              placeholder="输入一些示例文本..."
              className="max-w-md"
            />
            <p className="text-sm text-gray-500">
              这是一个示例输入框，用于展示表单功能
            </p>
          </div>

          <div className="pt-4 border-t">
            <Button
              onClick={saveSettings}
              disabled={saving}
              className={
                saved
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              }>
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
                  {t("saving")}
                </>
              ) : saved ? (
                <>
                  <span className="mr-2">✅</span>
                  {t("saved")}
                </>
              ) : (
                <>
                  <span className="mr-2">💾</span>
                  {t("saveSettings")}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm mt-6">
        <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-t-lg">
          <CardTitle className="flex items-center">
            <span className="mr-2">📋</span>
            {t("aboutThisTemplate")}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-gray-700 mb-4">
            {t("templateDescription")}
          </p>
          <div className="border-t pt-4">
            <h4 className="text-lg font-semibold mb-3 flex items-center">
              <span className="mr-2">⭐</span>
              {t("features")}
            </h4>
            <div className="grid gap-3">
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                <span>{t("plasmoFramework")}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                <span>{t("tailwindCss")}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                <span>{t("shadcnComponents")}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                <span>{t("typeScript")}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t">
            <h4 className="text-lg font-semibold mb-3 flex items-center">
              <span className="mr-2">🛠️</span>
              技术栈
            </h4>
            <div className="flex flex-wrap gap-2">
              {["Plasmo", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm rounded-full font-medium">
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm">
          🚀 Ready to build amazing browser extensions!
        </p>
      </div>
    </div>
  )
}

export default OptionsPage
