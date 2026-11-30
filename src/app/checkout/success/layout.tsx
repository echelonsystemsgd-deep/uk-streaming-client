import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed | ChitramTV UK Checkout",
  description: "Your ChitramTV UK order has been confirmed with PayPal Buyer Protection.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

