"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Sparkles } from "lucide-react"

export default function PaymentDetailsCard() {
  const [paymentMethod, setPaymentMethod] = useState<"credit-card" | "paypal">("paypal")
  const [cardNumber, setCardNumber] = useState("7810 8871 4600 0000")
  const [nameOnCard, setNameOnCard] = useState("Sienna Hewitt")
  const [expiry, setExpiry] = useState("")
  const [cvv, setCvv] = useState("")
  const [isPaypalConnected, setIsPaypalConnected] = useState(true)

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "")
    const chunks = cleaned.match(/.{1,4}/g)
    return chunks ? chunks.join(" ") : cleaned
  }

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 6)}`
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "")
    if (value.length <= 16) {
      setCardNumber(formatCardNumber(value))
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 6) {
      setExpiry(formatExpiry(value))
    }
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 3) {
      setCvv(value)
    }
  }

  const maskCardNumber = (number: string) => {
    const cleaned = number.replace(/\s/g, "")
    if (cleaned.length <= 4) return number
    const lastFour = cleaned.slice(-4)
    const masked = cleaned.slice(0, -4).replace(/\d/g, "0")
    return formatCardNumber(masked + lastFour)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        {/* Gradient Card Display */}
        <motion.div
          layout
          className="relative overflow-hidden rounded-xl bg-gradient-to-br from-pink-400 via-purple-400 to-yellow-400 p-6 text-white shadow-lg"
        >
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">Untitled UI</span>
          </div>

          <AnimatePresence mode="wait">
            {paymentMethod === "paypal" ? (
              <motion.div
                key="paypal-info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-2"
              >
                <p className="text-sm font-medium tracking-wide">SIENNA HEWITT</p>
                <p className="text-sm">sienna@untitledui.com</p>
                <p className="text-xs mt-4 text-right opacity-90">PAYPAL</p>
              </motion.div>
            ) : (
              <motion.div
                key="card-info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <p className="text-sm font-medium tracking-wide">SIENNA HEWITT</p>
                <p className="text-lg font-mono tracking-wider">{maskCardNumber(cardNumber)}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs opacity-75">{expiry || "MM/YYYY"}</span>
                  <span className="text-xs">•••</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Payment Method Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Update payment method</h2>

          <Tabs
            value={paymentMethod}
            onValueChange={(value) => setPaymentMethod(value as "credit-card" | "paypal")}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="credit-card" className="gap-2">
                <CreditCard className="w-4 h-4" />
                Credit card
              </TabsTrigger>
              <TabsTrigger value="paypal" className="gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.067 8.478c.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 00-.794.68l-.04.22-.63 3.993-.028.15a.805.805 0 01-.794.68H7.72a.483.483 0 01-.477-.558L7.418 21h1.518l.95-6.02h1.385c4.678 0 7.75-2.203 8.796-6.502z" />
                  <path d="M2.379 0h7.99c1.384 0 2.485.296 3.089 1.03.581.706.76 1.747.76 2.982 0 .356-.03.735-.088 1.14-.93 4.85-4.224 6.816-8.408 6.816H3.533a.95.95 0 00-.938.803L1.446 19.35a.57.57 0 01-.563.483H-1.03a.483.483 0 01-.477-.558L2.379 0z" />
                </svg>
                PayPal
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <AnimatePresence mode="wait">
            {paymentMethod === "paypal" ? (
              <motion.div
                key="paypal-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 overflow-hidden"
              >
                {isPaypalConnected ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 border rounded-lg bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                        P
                      </div>
                      <div>
                        <p className="font-medium text-sm">Sienna Hewitt</p>
                        <p className="text-xs text-muted-foreground">sienna@untitledui.com</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setIsPaypalConnected(false)} className="text-sm">
                      Sign out
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-4"
                  >
                    <Button variant="link" onClick={() => setIsPaypalConnected(true)} className="text-sm">
                      Add account
                    </Button>
                  </motion.div>
                )}

                <Button className="w-full bg-[#FFC439] hover:bg-[#FFB700] text-black font-semibold" size="lg">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.067 8.478c.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 00-.794.68l-.04.22-.63 3.993-.028.15a.805.805 0 01-.794.68H7.72a.483.483 0 01-.477-.558L7.418 21h1.518l.95-6.02h1.385c4.678 0 7.75-2.203 8.796-6.502z" />
                    <path d="M2.379 0h7.99c1.384 0 2.485.296 3.089 1.03.581.706.76 1.747.76 2.982 0 .356-.03.735-.088 1.14-.93 4.85-4.224 6.816-8.408 6.816H3.533a.95.95 0 00-.938.803L1.446 19.35a.57.57 0 01-.563.483H-1.03a.483.483 0 01-.477-.558L2.379 0z" />
                  </svg>
                  PayPal
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="card-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 overflow-hidden"
              >
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <Label htmlFor="name">
                    Name on card <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={nameOnCard}
                    onChange={(e) => setNameOnCard(e.target.value)}
                    placeholder="Sienna Hewitt"
                    className="mt-1.5"
                  />
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <Label htmlFor="card-number">
                    Card number <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="card-number"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="0000 0000 0000 0000"
                      className="pl-10"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                      <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="2" y="5" width="20" height="14" rx="2" fill="white" />
                        <rect
                          x="2"
                          y="5"
                          width="20"
                          height="14"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <rect x="2" y="9" width="20" height="3" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Label htmlFor="expiry">
                      Expiry <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="expiry"
                      value={expiry}
                      onChange={handleExpiryChange}
                      placeholder="MM/YYYY"
                      className="mt-1.5"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <Label htmlFor="cvv">
                      CVV <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="cvv"
                      type="password"
                      value={cvv}
                      onChange={handleCvvChange}
                      placeholder="•••"
                      className="mt-1.5"
                      maxLength={3}
                    />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-3 pt-2"
        >
          <Button variant="outline" className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button className="flex-1 bg-black hover:bg-black/90 text-white">Save changes</Button>
        </motion.div>
      </div>
    </motion.div>
  )
}
