const VALID_PROMO_CODES = {
  SAVE10: { discount: 10, description: "Standard savings" },
  WELCOME15: { discount: 15, description: "New customer welcome" },
  SAVE20: { discount: 20, description: "Premium discount" },
  SUMMER25: { discount: 25, description: "Seasonal sale" }
};

const PAYMENT_METHOD_COPY = {
  credit_card: "Secure card checkout with instant confirmation.",
  upi: "Use your UPI ID and approve the payment in your preferred app.",
  wallet: "Choose your wallet for a fast, one tap checkout flow.",
  netbanking: "You will be redirected to your bank's secure payment page.",
  cod: "Pay in cash when your order is delivered to your doorstep."
};

const PAYMENT_METHOD_LABELS = {
  credit_card: "Card",
  upi: "UPI",
  wallet: "Wallet",
  netbanking: "Net Banking",
  cod: "Cash on Delivery"
};

let promoFeedback = {
  type: "neutral",
  message: "Available codes: SAVE10, WELCOME15, SAVE20, SUMMER25"
};

function formatCurrencyHtml(value) {
  return `&#8377;${Math.round(Number(value) || 0).toLocaleString("en-IN")}`;
}

function toDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

function getCheckoutShippingState() {
  return checkoutData.shippingAddress && typeof checkoutData.shippingAddress === "object"
    ? checkoutData.shippingAddress
    : {};
}

async function fetchCheckoutItems() {
  if (!currentUserId) {
    return Array.isArray(cart) ? cart : [];
  }

  const cartResponse = await apiCall(`/cart/${currentUserId}`);

  if (Array.isArray(cartResponse?.data)) {
    cart = cartResponse.data;
    return cartResponse.data;
  }

  return Array.isArray(cart) ? cart : [];
}

function recalculateCheckoutTotals() {
  const subtotal = checkoutData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const promo = VALID_PROMO_CODES[checkoutData.promoCode] || null;
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = Math.round(taxableAmount * 0.05);

  checkoutData.subtotal = subtotal;
  checkoutData.total = subtotal;
  checkoutData.discount = discount;
  checkoutData.tax = tax;
  checkoutData.finalTotal = taxableAmount + tax;
}

function updateCheckoutHeroStats() {
  const itemCountEl = document.getElementById("checkoutHeroItemCount");
  const totalEl = document.getElementById("checkoutHeroTotal");
  const savingsEl = document.getElementById("checkoutHeroSavings");
  const itemCount = checkoutData.items.reduce((sum, item) => sum + item.quantity, 0);

  if (itemCountEl) itemCountEl.textContent = String(itemCount);
  if (totalEl) totalEl.innerHTML = formatCurrencyHtml(checkoutData.finalTotal || 0);
  if (savingsEl) savingsEl.innerHTML = formatCurrencyHtml(checkoutData.discount || 0);
}

function mapCheckoutItems(rawItems) {
  return rawItems
    .map(item => {
      const product = products.find(p => p.id === parseInt(item.productId, 10));
      if (!product) return null;

      return {
        productId: String(product.id),
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        quantity: item.quantity || 1
      };
    })
    .filter(Boolean);
}

async function populateCheckoutFromCart(resetPromo = true) {
  const items = mapCheckoutItems(await fetchCheckoutItems());

  if (items.length === 0) {
    checkoutData.items = [];
    checkoutData.subtotal = 0;
    checkoutData.total = 0;
    checkoutData.discount = 0;
    checkoutData.tax = 0;
    checkoutData.finalTotal = 0;
    checkoutData.promoCode = "";
    return false;
  }

  const existingShipping = getCheckoutShippingState();

  checkoutData.items = items;
  checkoutData.paymentMethod = checkoutData.paymentMethod || "credit_card";
  checkoutData.shippingAddress = existingShipping;

  if (resetPromo) {
    checkoutData.promoCode = "";
    promoFeedback = {
      type: "neutral",
      message: "Available codes: SAVE10, WELCOME15, SAVE20, SUMMER25"
    };
  }

  recalculateCheckoutTotals();
  return true;
}

function renderPaymentReview() {
  const reviewContainer = document.getElementById("paymentReviewItems");
  if (!reviewContainer) return;

  if (!checkoutData.items.length) {
    reviewContainer.innerHTML = `
      <div class="payment-empty-state">
        <i class="fas fa-bag-shopping"></i>
        <h3>Your cart is empty</h3>
        <p>Add a few products to continue with checkout.</p>
        <button class="btn-primary" type="button" onclick="showPage('products')">Browse Products</button>
      </div>
    `;
    return;
  }

  reviewContainer.innerHTML = checkoutData.items.map(item => `
    <div class="payment-review-item">
      <div class="payment-review-image">
        <img src="${item.image}" alt="${item.name}"/>
      </div>
      <div class="payment-review-copy">
        <div class="payment-review-tag-row">
          <span class="payment-review-tag">${item.category}</span>
          <span class="payment-review-tag subtle">Ready to dispatch</span>
        </div>
        <strong>${item.name}</strong>
        <span>Prepared with secure packaging and live order tracking after payment.</span>
        <div class="payment-review-meta">
          <small><i class="fas fa-layer-group"></i> Qty ${item.quantity}</small>
          <small><i class="fas fa-truck-fast"></i> Dispatch in 24 hours</small>
        </div>
      </div>
      <div class="payment-review-price">
        <strong>${formatCurrencyHtml(item.price * item.quantity)}</strong>
        <span>${formatCurrencyHtml(item.price)} each</span>
      </div>
    </div>
  `).join("");
}

function renderCartSummary(total, count) {
  const cartSummary = document.getElementById("cartSummary");
  if (!cartSummary) return;

  const hasItems = count > 0;
  const tax = Math.round(total * 0.05);
  const grandTotal = total + tax;

  cartSummary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal (${count} items)</span><span>${formatCurrencyHtml(total)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>Free</span></div>
    <div class="summary-row"><span>Tax</span><span>${formatCurrencyHtml(tax)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatCurrencyHtml(grandTotal)}</span></div>
    ${hasItems ? `
      <button class="btn-primary checkout-btn" type="button" onclick="proceedToCheckout()">Proceed to Checkout</button>
      <p style="margin-top:0.9rem;color:var(--text-muted);font-size:0.84rem;line-height:1.6">
        Discount codes and payment options will be available on the secure checkout page.
      </p>
    ` : `
      <p style="margin-top:0.9rem;color:var(--text-muted);font-size:0.84rem;line-height:1.6">
        Add products to your cart to continue to checkout.
      </p>
    `}
  `;
}

function updatePaymentSummary() {
  const summary = document.getElementById("paymentSummary");
  const completeButton = document.getElementById("completePaymentBtn");

  if (!summary || !completeButton) return;

  if (!checkoutData.items.length) {
    summary.innerHTML = `
      <h3>Order Summary</h3>
      <div class="payment-empty-state">
        <i class="fas fa-receipt"></i>
        <h3>No items yet</h3>
        <p>Your summary will appear here once you add products to your cart.</p>
      </div>
    `;
    completeButton.disabled = true;
    completeButton.textContent = "Complete Payment";
    updateCheckoutHeroStats();
    return;
  }

  recalculateCheckoutTotals();

  const itemCount = checkoutData.items.reduce((sum, item) => sum + item.quantity, 0);
  const promoMeta = VALID_PROMO_CODES[checkoutData.promoCode] || null;
  const promoClass = promoFeedback.type === "error" ? "error" : (promoFeedback.type === "success" ? "success" : "neutral");
  const shippingLabel = [
    checkoutData.shippingAddress?.city,
    checkoutData.shippingAddress?.state
  ].filter(Boolean).join(", ") || "your saved address";

  summary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="payment-summary-hero">
      <div>
        <span>Payable today</span>
        <strong>${formatCurrencyHtml(checkoutData.finalTotal)}</strong>
      </div>
      <div class="payment-summary-pill">
        <i class="fas fa-shield-halved"></i>
        <span>Secure</span>
      </div>
    </div>
    <div class="payment-mini-list">
      ${checkoutData.items.map(item => `
        <div class="payment-mini-item">
          <div class="payment-mini-thumb">
            <img src="${item.image}" alt="${item.name}"/>
          </div>
          <div class="payment-mini-copy">
            <strong>${item.name}</strong>
            <span>Qty ${item.quantity}</span>
          </div>
          <div class="payment-mini-price">${formatCurrencyHtml(item.price * item.quantity)}</div>
        </div>
      `).join("")}
    </div>

    <div class="payment-summary-row">
      <span>Subtotal (${itemCount} items)</span>
      <span>${formatCurrencyHtml(checkoutData.subtotal)}</span>
    </div>
    <div class="payment-summary-row">
      <span>Shipping</span>
      <span>Free</span>
    </div>
    <div class="payment-summary-row">
      <span>Tax</span>
      <span>${formatCurrencyHtml(checkoutData.tax)}</span>
    </div>
    <div class="payment-summary-row discount">
      <span>Discount</span>
      <span>${checkoutData.discount ? `-${formatCurrencyHtml(checkoutData.discount)}` : formatCurrencyHtml(0)}</span>
    </div>
    <div class="payment-summary-row payment-summary-total">
      <span>Total</span>
      <span>${formatCurrencyHtml(checkoutData.finalTotal)}</span>
    </div>

    <div class="payment-summary-callout">
      <i class="fas fa-location-dot"></i>
      <div>
        <strong>Shipping to ${shippingLabel}</strong>
        <span>${checkoutData.paymentMethod === "cod" ? "Payment will be collected on delivery." : `Pay with ${PAYMENT_METHOD_LABELS[checkoutData.paymentMethod] || "your selected method"} and unlock faster dispatch.`}</span>
      </div>
    </div>

    <div class="payment-promo">
      <input type="text" id="promoCodeInput" placeholder="Promo code" value="${checkoutData.promoCode || ""}"/>
      <button type="button" onclick="applyPromoCode()">${promoMeta ? "Update" : "Apply"}</button>
    </div>
    <div class="promo-feedback ${promoClass}">
      ${promoMeta ? `${checkoutData.promoCode} applied - ${promoMeta.discount}% off. <a href="#" onclick="removePromoCode(); return false;">Remove</a>` : promoFeedback.message}
    </div>

    <div class="payment-security-list">
      <span><i class="fas fa-lock"></i> SSL 256-bit secure checkout</span>
      <span><i class="fas fa-shield-halved"></i> Fraud detection enabled</span>
      <span><i class="fas fa-circle-check"></i> Verified merchant protection</span>
    </div>
  `;

  completeButton.disabled = false;
  completeButton.textContent = checkoutData.paymentMethod === "cod" ? "Place Order" : "Complete Payment";
  updateCheckoutHeroStats();
}

function fillShippingForm() {
  const shipping = getCheckoutShippingState();
  const defaults = {
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India"
  };

  const values = { ...defaults, ...shipping };
  const fieldMap = {
    shippingName: values.name,
    shippingEmail: values.email,
    shippingPhone: values.phone,
    shippingAddress: values.address,
    shippingCity: values.city,
    shippingState: values.state,
    shippingPostal: values.postalCode,
    shippingCountry: values.country
  };

  Object.entries(fieldMap).forEach(([id, value]) => {
    const input = document.getElementById(id);
    if (input) input.value = value || "";
  });
}

function setFieldError(inputId, message) {
  const errorEl = document.getElementById(`${inputId}Error`);
  const inputEl = document.getElementById(inputId);

  if (errorEl) {
    errorEl.textContent = message || "";
  }

  if (inputEl) {
    inputEl.classList.toggle("error", Boolean(message));
    inputEl.classList.toggle("success", !message && Boolean(inputEl.value.trim()));
  }
}

function validateShippingForm(showErrors = true) {
  const values = {
    name: document.getElementById("shippingName")?.value.trim() || "",
    email: document.getElementById("shippingEmail")?.value.trim() || "",
    phone: document.getElementById("shippingPhone")?.value.trim() || "",
    address: document.getElementById("shippingAddress")?.value.trim() || "",
    city: document.getElementById("shippingCity")?.value.trim() || "",
    state: document.getElementById("shippingState")?.value.trim() || "",
    postalCode: document.getElementById("shippingPostal")?.value.trim() || "",
    country: document.getElementById("shippingCountry")?.value.trim() || ""
  };

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  const phoneDigits = toDigits(values.phone);
  const postalDigits = toDigits(values.postalCode);

  const errors = {
    shippingName: values.name.length < 2 ? "Enter a valid full name." : "",
    shippingEmail: !emailValid ? "Enter a valid email address." : "",
    shippingPhone: phoneDigits.length < 10 ? "Enter a valid phone number." : "",
    shippingAddress: values.address.length < 6 ? "Enter your full street address." : "",
    shippingCity: values.city.length < 2 ? "Enter your city." : "",
    shippingState: values.state.length < 2 ? "Enter your state." : "",
    shippingPostal: postalDigits.length < 5 ? "Enter a valid postal code." : "",
    shippingCountry: values.country.length < 2 ? "Enter your country." : ""
  };

  if (showErrors) {
    Object.entries(errors).forEach(([id, message]) => setFieldError(id, message));
  } else {
    Object.keys(errors).forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.classList.toggle("error", false);
        input.classList.toggle("success", Boolean(input.value.trim()) && !errors[id]);
      }
    });
  }

  const valid = Object.values(errors).every(error => !error);

  if (valid) {
    checkoutData.shippingAddress = values;
  }

  return valid;
}

function detectCardBrand(cardNumber) {
  const digits = toDigits(cardNumber);
  if (/^4/.test(digits)) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "MC";
  if (/^3[47]/.test(digits)) return "AMEX";
  if (/^6/.test(digits)) return "RUPAY";
  return "CARD";
}

function updateCardPreview() {
  const number = document.getElementById("cardNumber")?.value.trim() || "";
  const name = document.getElementById("cardName")?.value.trim() || "";
  const expiry = document.getElementById("cardExpiry")?.value.trim() || "";

  const numberPreview = document.getElementById("previewCardNumber");
  const namePreview = document.getElementById("previewCardName");
  const expiryPreview = document.getElementById("previewCardExpiry");
  const brandPreview = document.getElementById("previewCardBrand");

  if (numberPreview) numberPreview.textContent = number || "0000 0000 0000 0000";
  if (namePreview) namePreview.textContent = name || "Your Name";
  if (expiryPreview) expiryPreview.textContent = expiry || "MM/YY";
  if (brandPreview) brandPreview.textContent = detectCardBrand(number);
}

function validateCardForm(showErrors = true) {
  const cardName = document.getElementById("cardName")?.value.trim() || "";
  const cardNumber = toDigits(document.getElementById("cardNumber")?.value || "");
  const cardExpiry = document.getElementById("cardExpiry")?.value.trim() || "";
  const cardCvv = toDigits(document.getElementById("cardCvv")?.value || "");

  const [monthText, yearText] = cardExpiry.split("/");
  const month = Number(monthText);
  const year = Number(yearText);
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  const expiryValid = Boolean(
    monthText &&
    yearText &&
    month >= 1 &&
    month <= 12 &&
    yearText.length === 2 &&
    (year > currentYear || (year === currentYear && month >= currentMonth))
  );

  const errors = {
    cardName: cardName.length < 2 ? "Enter the name shown on the card." : "",
    cardNumber: cardNumber.length < 13 || cardNumber.length > 19 ? "Enter a valid card number." : "",
    cardExpiry: !expiryValid ? "Enter a valid future expiry date." : "",
    cardCvv: cardCvv.length < 3 || cardCvv.length > 4 ? "Enter a valid CVV." : ""
  };

  if (showErrors) {
    Object.entries(errors).forEach(([id, message]) => setFieldError(id, message));
  } else {
    Object.keys(errors).forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.classList.toggle("error", false);
        input.classList.toggle("success", Boolean(input.value.trim()) && !errors[id]);
      }
    });
  }

  return Object.values(errors).every(error => !error);
}

function validatePaymentDetails(showErrors = true) {
  const method = checkoutData.paymentMethod || "credit_card";

  if (method === "credit_card") {
    return validateCardForm(showErrors);
  }

  if (method === "upi") {
    const upiId = document.getElementById("upiId")?.value.trim() || "";
    const error = /^[\w.\-]{2,}@[\w.\-]{2,}$/.test(upiId) ? "" : "Enter a valid UPI ID.";
    if (showErrors) setFieldError("upiId", error);
    return !error;
  }

  if (method === "wallet") {
    const walletProvider = document.getElementById("walletProvider")?.value || "";
    const error = walletProvider ? "" : "Select a wallet provider.";
    if (showErrors) setFieldError("walletProvider", error);
    return !error;
  }

  if (method === "netbanking") {
    const bankName = document.getElementById("bankName")?.value || "";
    const error = bankName ? "" : "Select your bank.";
    if (showErrors) setFieldError("bankName", error);
    return !error;
  }

  return true;
}

function updateCheckoutProgress() {
  const reviewStep = document.getElementById("checkoutStepReview");
  const shippingStep = document.getElementById("checkoutStepShipping");
  const paymentStep = document.getElementById("checkoutStepPayment");

  if (!reviewStep || !shippingStep || !paymentStep) return;

  const shippingValid = validateShippingForm(false);
  const paymentValid = validatePaymentDetails(false);

  reviewStep.className = `checkout-step ${checkoutData.items.length ? "completed" : "active"}`.trim();
  shippingStep.className = `checkout-step ${shippingValid ? "completed" : "active"}`.trim();
  paymentStep.className = `checkout-step ${paymentValid ? "completed" : "active"}`.trim();
}

function renderPaymentMethodState() {
  const hint = document.getElementById("paymentMethodHint");
  if (hint) {
    hint.textContent = PAYMENT_METHOD_COPY[checkoutData.paymentMethod] || PAYMENT_METHOD_COPY.credit_card;
  }

  document.querySelectorAll(".payment-method-card").forEach(cardEl => {
    cardEl.classList.toggle("active", cardEl.dataset.method === checkoutData.paymentMethod);
  });

  document.querySelectorAll("[data-payment-panel]").forEach(panel => {
    const isActive = panel.getAttribute("data-payment-panel") === checkoutData.paymentMethod;
    panel.hidden = !isActive;
  });

  updatePaymentSummary();
  updateCheckoutProgress();
}

function selectPaymentMethod(method) {
  checkoutData.paymentMethod = method;
  renderPaymentMethodState();
}

function applyPromoCode() {
  const promoInput = document.getElementById("promoCodeInput");
  const code = promoInput?.value.trim().toUpperCase() || "";

  if (!code) {
    checkoutData.promoCode = "";
    promoFeedback = {
      type: "error",
      message: "Enter a promo code to apply a discount."
    };
    updatePaymentSummary();
    return;
  }

  if (!VALID_PROMO_CODES[code]) {
    checkoutData.promoCode = "";
    promoFeedback = {
      type: "error",
      message: "That promo code is not valid. Try SAVE10 or WELCOME15."
    };
    updatePaymentSummary();
    return;
  }

  checkoutData.promoCode = code;
  promoFeedback = {
    type: "success",
    message: `${code} applied successfully.`
  };
  updatePaymentSummary();
  showToast(`${code} applied successfully`, "success");
}

function removePromoCode() {
  checkoutData.promoCode = "";
  promoFeedback = {
    type: "neutral",
    message: "Promo removed. You can still use SAVE10, WELCOME15, SAVE20, or SUMMER25."
  };
  updatePaymentSummary();
}

function formatCardNumber(input) {
  const digits = toDigits(input.value).slice(0, 19);
  input.value = digits.replace(/(.{4})/g, "$1 ").trim();
  updateCardPreview();
}

function formatExpiry(input) {
  const digits = toDigits(input.value).slice(0, 4);
  input.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  updateCardPreview();
}

function formatCvv(input) {
  input.value = toDigits(input.value).slice(0, 4);
}

function formatPhoneInput(input) {
  input.value = toDigits(input.value).slice(0, 10);
}

function formatPostalInput(input) {
  input.value = toDigits(input.value).slice(0, 6);
}

function handleShippingInput() {
  validateShippingForm(false);
  updateCheckoutProgress();
}

function handlePaymentFieldChange() {
  validatePaymentDetails(false);
  updateCheckoutProgress();
}

function renderEmptyPaymentState() {
  const content = document.getElementById("paymentContent");
  const successState = document.getElementById("paymentSuccessState");

  if (successState) {
    successState.hidden = true;
    successState.innerHTML = "";
  }

  if (content) {
    content.hidden = false;
  }

  renderPaymentReview();
  updatePaymentSummary();
  updateCheckoutProgress();
  updateCheckoutHeroStats();
}

function showCheckoutSuccess(orderSnapshot) {
  const content = document.getElementById("paymentContent");
  const successState = document.getElementById("paymentSuccessState");

  if (!content || !successState) return;

  content.hidden = true;
  successState.hidden = false;
  const itemCount = orderSnapshot.items.reduce((sum, item) => sum + item.quantity, 0);
  const destinationLine = [
    orderSnapshot.shippingAddress.address,
    orderSnapshot.shippingAddress.city,
    orderSnapshot.shippingAddress.state,
    orderSnapshot.shippingAddress.postalCode
  ].filter(Boolean).join(", ");

  successState.innerHTML = `
    <div class="payment-success-card">
      <div class="payment-success-hero">
        <div class="payment-success-icon">
          <i class="fas fa-circle-check"></i>
        </div>
        <div class="payment-success-copy">
          <h3>${orderSnapshot.paymentMethod === "cod" ? "Order placed successfully" : "Payment completed successfully"}</h3>
          <p>Your order is confirmed. We have received your request and will share tracking details as soon as the package is dispatched.</p>
        </div>
      </div>

      <div class="payment-success-banner">
        <div>
          <span>Reference</span>
          <strong>${orderSnapshot.reference}</strong>
        </div>
        <div>
          <span>Total paid</span>
          <strong>${formatCurrencyHtml(orderSnapshot.finalTotal)}</strong>
        </div>
        <div>
          <span>Items</span>
          <strong>${itemCount}</strong>
        </div>
      </div>

      <div class="payment-success-meta">
        <div class="meta-box">
          <span>Order Reference</span>
          <strong>${orderSnapshot.reference}</strong>
        </div>
        <div class="meta-box">
          <span>Amount</span>
          <strong>${formatCurrencyHtml(orderSnapshot.finalTotal)}</strong>
        </div>
        <div class="meta-box">
          <span>Payment Method</span>
          <strong>${PAYMENT_METHOD_LABELS[orderSnapshot.paymentMethod] || "Payment"}</strong>
        </div>
      </div>

      <div class="payment-success-meta">
        <div class="meta-box">
          <span>Delivering To</span>
          <strong>${orderSnapshot.shippingAddress.name}</strong>
        </div>
        <div class="meta-box">
          <span>Destination</span>
          <strong>${orderSnapshot.shippingAddress.city}, ${orderSnapshot.shippingAddress.country}</strong>
        </div>
        <div class="meta-box">
          <span>Estimated Dispatch</span>
          <strong>Within 24 hours</strong>
        </div>
      </div>

      <div class="payment-success-address">
        <i class="fas fa-location-dot"></i>
        <div>
          <strong>Delivery address</strong>
          <span>${destinationLine}</span>
        </div>
      </div>

      <div class="payment-success-actions">
        <button type="button" class="btn-primary" onclick="showPage('products')">Continue Shopping</button>
        <button type="button" class="checkout-back-btn" onclick="showPage('dispatch')">Track Order</button>
        <button type="button" class="checkout-back-btn" onclick="showPage('home')">Return Home</button>
      </div>
    </div>
  `;
}

function saveOrderForTracking(orderData) {
  const savedOrders = JSON.parse(localStorage.getItem("preferra_demo_orders") || "[]");
  const orderReference = orderData.reference;
  const normalizedOrder = {
    reference: orderReference,
    id: orderData.reference,
    _id: orderData.reference,
    items: orderData.items,
    total: orderData.finalTotal,
    status: orderData.status || "pending",
    createdAt: orderData.createdAt || new Date().toISOString(),
    shippingAddress: orderData.shippingAddress,
    paymentMethod: orderData.paymentMethod,
    promoCode: orderData.promoCode || "",
    userId: currentUserId
  };

  const dedupedOrders = savedOrders.filter(order =>
    (order.reference || order._id || order.id) !== normalizedOrder.reference &&
    (order._id || order.id) !== normalizedOrder._id
  );

  dedupedOrders.unshift({
    ...normalizedOrder,
    reference: orderData.reference
  });

  localStorage.setItem("preferra_demo_orders", JSON.stringify(dedupedOrders));
}

async function clearCheckoutCart() {
  if (currentUserId) {
    await apiCall(`/cart/clear/${currentUserId}`, "POST");
  }

  cart = [];
  updateBadges();
  refreshProductUI();
}

async function proceedToCheckout() {
  if (!currentUserId) {
    showToast("Please login to continue checkout", "error");
    showPage("login");
    return;
  }

  const hasItems = await populateCheckoutFromCart(true);

  if (!hasItems) {
    showToast("Your cart is empty", "error");
    showPage("cart");
    return;
  }

  showPage("payment");
}

async function initPaymentPage() {
  const successState = document.getElementById("paymentSuccessState");
  const content = document.getElementById("paymentContent");

  if (successState) {
    successState.hidden = true;
    successState.innerHTML = "";
  }

  if (content) {
    content.hidden = false;
  }

  if (!checkoutData.items.length) {
    await populateCheckoutFromCart(false);
  } else {
    recalculateCheckoutTotals();
  }

  fillShippingForm();
  renderPaymentReview();
  updateCardPreview();
  renderPaymentMethodState();
  updatePaymentSummary();
  updateCheckoutProgress();
  updateCheckoutHeroStats();
}

async function processPayment() {
  if (!checkoutData.items.length) {
    showToast("Your cart is empty", "error");
    showPage("cart");
    return;
  }

  const shippingValid = validateShippingForm(true);
  const paymentValid = validatePaymentDetails(true);
  updateCheckoutProgress();

  if (!shippingValid || !paymentValid) {
    showToast("Please review the highlighted fields", "error");
    return;
  }

  const button = document.getElementById("completePaymentBtn");
  if (button) {
    button.disabled = true;
    button.textContent = checkoutData.paymentMethod === "cod" ? "Placing Order..." : "Processing Payment...";
  }

  const orderSnapshot = {
    ...checkoutData,
    shippingAddress: { ...getCheckoutShippingState() }
  };

  const orderPayload = {
    userId: currentUserId,
    items: orderSnapshot.items.map(item => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    })),
    total: orderSnapshot.finalTotal,
    shippingAddress: {
      name: orderSnapshot.shippingAddress.name,
      address: orderSnapshot.shippingAddress.address,
      city: orderSnapshot.shippingAddress.city,
      postalCode: orderSnapshot.shippingAddress.postalCode,
      country: orderSnapshot.shippingAddress.country,
      email: orderSnapshot.shippingAddress.email,
      phone: orderSnapshot.shippingAddress.phone,
      state: orderSnapshot.shippingAddress.state
    },
    paymentMethod: orderSnapshot.paymentMethod,
    promoCode: orderSnapshot.promoCode || ""
  };

  showToast(orderSnapshot.paymentMethod === "cod" ? "Placing your order..." : "Processing your payment...", "info");

  await new Promise(resolve => setTimeout(resolve, 900));

  const orderResponse = await apiCall("/orders/create", "POST", orderPayload);
  const fallbackReference = `PFR-${Date.now().toString().slice(-8)}`;

  orderSnapshot.reference = orderResponse?.order?._id || fallbackReference;
  orderSnapshot.status = orderResponse?.order?.status || "pending";
  orderSnapshot.createdAt = orderResponse?.order?.createdAt || new Date().toISOString();

  saveOrderForTracking(orderSnapshot);

  await clearCheckoutCart();
  showCheckoutSuccess(orderSnapshot);

  checkoutData.items = [];
  checkoutData.subtotal = 0;
  checkoutData.total = 0;
  checkoutData.discount = 0;
  checkoutData.tax = 0;
  checkoutData.finalTotal = 0;
  checkoutData.promoCode = "";
  updateCheckoutHeroStats();

  promoFeedback = {
    type: "neutral",
    message: "Available codes: SAVE10, WELCOME15, SAVE20, SUMMER25"
  };

  if (button) {
    button.disabled = false;
    button.textContent = "Complete Payment";
  }

  showToast(orderSnapshot.paymentMethod === "cod" ? "Order placed successfully" : "Payment completed successfully", "success");
}

window.applyPromoCode = applyPromoCode;
window.formatCardNumber = formatCardNumber;
window.formatCvv = formatCvv;
window.formatExpiry = formatExpiry;
window.formatPhoneInput = formatPhoneInput;
window.formatPostalInput = formatPostalInput;
window.handlePaymentFieldChange = handlePaymentFieldChange;
window.handleShippingInput = handleShippingInput;
window.initPaymentPage = initPaymentPage;
window.processPayment = processPayment;
window.proceedToCheckout = proceedToCheckout;
window.removePromoCode = removePromoCode;
window.renderCartSummary = renderCartSummary;
window.selectPaymentMethod = selectPaymentMethod;
window.updateCardPreview = updateCardPreview;
