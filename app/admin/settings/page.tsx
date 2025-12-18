"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Settings,
  Store,
  Bell,
  Shield,
  Palette,
  Globe,
  Mail,
  CreditCard,
  Truck,
  Save,
  Eye,
  EyeOff,
} from "lucide-react"
import toast from "react-hot-toast"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("store")
  const [saving, setSaving] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)

  const [storeSettings, setStoreSettings] = useState({
    storeName: "SmartTime",
    storeEmail: "support@smarttime.store",
    storePhone: "+92 300 1234567",
    storeAddress: "123 Tech Street, Karachi, Pakistan",
    currency: "PKR",
    timezone: "Asia/Karachi",
  })

  const [notificationSettings, setNotificationSettings] = useState({
    orderNotifications: true,
    lowStockAlerts: true,
    customerSignups: false,
    weeklyReports: true,
    emailNotifications: true,
    pushNotifications: false,
  })

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 10000,
    standardShippingFee: 500,
    expressShippingFee: 1000,
    processingTime: "1-2",
  })

  const handleSave = async () => {
    setSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast.success("Settings saved successfully!")
    setSaving(false)
  }

  const tabs = [
    { id: "store", label: "Store Info", icon: Store },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "shipping", label: "Shipping", icon: Truck },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your store settings</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {saving ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Changes
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl border border-border p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card rounded-2xl border border-border p-6"
          >
            {/* Store Info */}
            {activeTab === "store" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Store Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Store Name</label>
                      <input
                        type="text"
                        value={storeSettings.storeName}
                        onChange={(e) => setStoreSettings({ ...storeSettings, storeName: e.target.value })}
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        value={storeSettings.storeEmail}
                        onChange={(e) => setStoreSettings({ ...storeSettings, storeEmail: e.target.value })}
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                      <input
                        type="text"
                        value={storeSettings.storePhone}
                        onChange={(e) => setStoreSettings({ ...storeSettings, storePhone: e.target.value })}
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Currency</label>
                      <select
                        value={storeSettings.currency}
                        onChange={(e) => setStoreSettings({ ...storeSettings, currency: e.target.value })}
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      >
                        <option value="PKR">PKR - Pakistani Rupee</option>
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-2">Address</label>
                      <textarea
                        value={storeSettings.storeAddress}
                        onChange={(e) => setStoreSettings({ ...storeSettings, storeAddress: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { key: "orderNotifications", label: "New Order Notifications", desc: "Get notified when a new order is placed" },
                    { key: "lowStockAlerts", label: "Low Stock Alerts", desc: "Get alerts when products are running low" },
                    { key: "customerSignups", label: "Customer Signups", desc: "Notify when new customers register" },
                    { key: "weeklyReports", label: "Weekly Reports", desc: "Receive weekly sales and performance reports" },
                    { key: "emailNotifications", label: "Email Notifications", desc: "Receive notifications via email" },
                    { key: "pushNotifications", label: "Push Notifications", desc: "Receive browser push notifications" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                      <div>
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      <button
                        onClick={() =>
                          setNotificationSettings({
                            ...notificationSettings,
                            [item.key]: !notificationSettings[item.key as keyof typeof notificationSettings],
                          })
                        }
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notificationSettings[item.key as keyof typeof notificationSettings]
                            ? "bg-primary"
                            : "bg-secondary border border-border"
                        }`}
                      >
                        <span
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                            notificationSettings[item.key as keyof typeof notificationSettings]
                              ? "translate-x-7"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Shipping */}
            {activeTab === "shipping" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Shipping Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Free Shipping Threshold (Rs.)</label>
                    <input
                      type="number"
                      value={shippingSettings.freeShippingThreshold}
                      onChange={(e) => setShippingSettings({ ...shippingSettings, freeShippingThreshold: Number(e.target.value) })}
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Standard Shipping Fee (Rs.)</label>
                    <input
                      type="number"
                      value={shippingSettings.standardShippingFee}
                      onChange={(e) => setShippingSettings({ ...shippingSettings, standardShippingFee: Number(e.target.value) })}
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Express Shipping Fee (Rs.)</label>
                    <input
                      type="number"
                      value={shippingSettings.expressShippingFee}
                      onChange={(e) => setShippingSettings({ ...shippingSettings, expressShippingFee: Number(e.target.value) })}
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Processing Time</label>
                    <select
                      value={shippingSettings.processingTime}
                      onChange={(e) => setShippingSettings({ ...shippingSettings, processingTime: e.target.value })}
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="1-2">1-2 Business Days</option>
                      <option value="2-3">2-3 Business Days</option>
                      <option value="3-5">3-5 Business Days</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Payment */}
            {activeTab === "payment" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Payment Methods</h3>
                <div className="space-y-4">
                  {[
                    { name: "Cash on Delivery", enabled: true, icon: "💵" },
                    { name: "Bank Transfer", enabled: true, icon: "🏦" },
                    { name: "JazzCash", enabled: false, icon: "📱" },
                    { name: "EasyPaisa", enabled: false, icon: "📱" },
                  ].map((method) => (
                    <div key={method.name} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{method.icon}</span>
                        <span className="font-medium text-foreground">{method.name}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        method.enabled ? "bg-emerald-500/10 text-emerald-500" : "bg-secondary text-muted-foreground"
                      }`}>
                        {method.enabled ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Security Settings</h3>
                
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <label className="block text-sm font-medium text-foreground mb-2">Admin Password</label>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="flex-1 px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                      Update
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-secondary/50 rounded-xl">
                  <label className="block text-sm font-medium text-foreground mb-2">API Keys</label>
                  <div className="flex items-center gap-2">
                    <input
                      type={showApiKey ? "text" : "password"}
                      value="sk_live_xxxxxxxxxxxxx"
                      readOnly
                      className="flex-1 px-4 py-2 bg-secondary border border-border rounded-lg text-foreground font-mono text-sm"
                    />
                    <button
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="p-2 bg-secondary border border-border rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance */}
            {activeTab === "appearance" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Appearance Settings</h3>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">Theme</label>
                  <div className="grid grid-cols-3 gap-4">
                    {["Light", "Dark", "System"].map((theme) => (
                      <button
                        key={theme}
                        className={`p-4 rounded-xl border-2 transition-colors ${
                          theme === "Dark" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className={`w-full h-20 rounded-lg mb-2 ${
                          theme === "Light" ? "bg-white" : theme === "Dark" ? "bg-gray-900" : "bg-gradient-to-r from-white to-gray-900"
                        }`} />
                        <span className="text-sm font-medium text-foreground">{theme}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">Primary Color</label>
                  <div className="flex gap-3">
                    {["#c9a227", "#3b82f6", "#10b981", "#8b5cf6", "#ef4444", "#f59e0b"].map((color) => (
                      <button
                        key={color}
                        className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                          color === "#c9a227" ? "border-white ring-2 ring-offset-2 ring-offset-background ring-primary" : "border-transparent"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

