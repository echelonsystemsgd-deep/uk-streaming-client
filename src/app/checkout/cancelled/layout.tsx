import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Cancelled | ChitramTV UK Checkout",
  description: "Your ChitramTV UK order was not completed. No funds were debited.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutCancelledLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

