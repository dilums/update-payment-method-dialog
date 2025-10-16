import PaymentDetailsCard from "./payment-details-card"
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update payment method dialog",
  description: "demo by @DilumSanjaya",
};

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <PaymentDetailsCard />
    </main>
  )
}
