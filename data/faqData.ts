
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  category: string;
  items: FaqItem[];
}

export const FAQ_DATA: FaqCategory[] = [
  {
    category: "Orders",
    items: [
      {
        id: "place-order",
        question: "How can I place an order?",
        answer:
          "Browse our products, add your desired items to the cart, and complete the checkout process. Once your order is submitted, an Order ID will be generated for your reference.",
      },
      {
        id: "order-confirmation",
        question: "How will I know if my order has been received?",
        answer:
          "After successfully placing your order, you will receive an Order ID. Keep this ID safe, as you will need it to track your order and communicate with our team.",
      },
      {
        id: "track-order",
        question: "How can I track my order?",
        answer:
          "Visit our Track Order page and enter your Order ID to check your order status. If you need further assistance, you can contact our support team.",
      },
      {
        id: "change-order",
        question: "Can I change or cancel my order?",
        answer:
          "If you need to change or cancel an order, please contact our team as soon as possible and provide your Order ID. Any changes will depend on the current order status.",
      },
    ],
  },
  {
    category: "Payments",
    items: [
      {
        id: "payment-methods",
        question: "How can I pay for my order?",
        answer:
          "Payment instructions are provided during the ordering process. Please follow the available instructions and contact our team if you need help completing your payment.",
      },
      {
        id: "payment-screenshot",
        question: "How do I submit my payment screenshot?",
        answer:
          "After placing your order, upload your payment screenshot through the provided payment submission option. Make sure the screenshot is clear and your Order ID is available for reference.",
      },
      {
        id: "payment-confirmation",
        question: "How will my payment be confirmed?",
        answer:
          "Once you submit your payment screenshot, our team will review the details and verify your payment. If additional information is required, our team may contact you.",
      },
      {
        id: "payment-issue",
        question: "What should I do if my payment is not confirmed?",
        answer:
          "If your payment has not been confirmed, please contact our support team and share your Order ID along with your payment details.",
      },
    ],
  },
  {
    category: "Delivery & Order Status",
    items: [
      {
        id: "delivery-time",
        question: "When will my order be delivered?",
        answer:
          "Delivery arrangements and estimated timelines are communicated by our team after reviewing your order. Please contact us with your Order ID for delivery updates.",
      },
      {
        id: "order-status",
        question: "What do the different order statuses mean?",
        answer:
          "Your order status helps you understand its current progress. For clarification about a particular status or the next steps, contact our team with your Order ID.",
      },
      {
        id: "delivery-contact",
        question: "Will someone contact me about my order?",
        answer:
          "Our team may contact you using the contact information provided during checkout to discuss order details, payment confirmation, or delivery arrangements.",
      },
    ],
  },
  {
    category: "Products",
    items: [
      {
        id: "product-information",
        question: "How can I get more information about a product?",
        answer:
          "You can check the product description and details on its product page. If you need additional information before ordering, please contact our support team.",
      },
      {
        id: "stock-availability",
        question: "How can I check if a product is available?",
        answer:
          "Product availability is displayed on the website where available. If you are unsure about an item's availability, contact our team before placing your order.",
      },
      {
        id: "wrong-product",
        question: "What should I do if I receive the wrong product?",
        answer:
          "Please contact our support team as soon as possible with your Order ID and clear photos of the received product so we can review the issue.",
      },
    ],
  },
  {
    category: "Returns & Support",
    items: [
      {
        id: "return-policy",
        question: "Can I return or exchange a product?",
        answer:
          "Return and exchange requests are reviewed by our team based on the product and order circumstances. Please contact us with your Order ID before sending any item back.",
      },
      {
        id: "damaged-product",
        question: "What if my product arrives damaged?",
        answer:
          "Please contact our team with your Order ID and clear photos of the damaged product. We will review your concern and guide you on the next steps.",
      },
      {
        id: "contact-support",
        question: "How can I contact customer support?",
        answer:
          "You can reach our team through the Contact Us page using the available contact details. Please include your Order ID when asking about an existing order.",
      },
    ],
  },
];
