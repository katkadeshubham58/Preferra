# 🧪 Payment Page - Quick Test Reference

## How to Test the Payment Page

### Step 1: Access the Payment Page
1. Add items to your cart
2. Click "Proceed to Checkout" button
3. You'll be redirected to the professional payment page

---

## Test Promo Codes ✨

| Code | Discount | Use Case |
|------|----------|----------|
| **SAVE10** | 10% | General discount |
| **WELCOME15** | 15% | New customer offer |
| **SAVE20** | 20% | Premium discount |
| **SUMMER25** | 25% | Seasonal promotion |
| **INVALID** | ❌ | Test error message |

**How to Apply:**
1. Scroll to "Promo Code" section
2. Enter code (e.g., SAVE10)
3. Click "Apply" button
4. See discount automatically calculated
5. Watch total update in sidebar

---

## Test Shipping Address

### Valid Example:
```
Name:       Rajesh Kumar
Email:      rajesh@example.com
Phone:      +91 98765 43210
Address:    123 MG Road, Apartment 5B
City:       Bangalore
State:      Karnataka
Postal:     560001
Country:    India
```

### Invalid Examples to Test:
- **Empty fields:** Leave a field blank → Error message
- **Invalid email:** "notanemail" → Email error
- **Short phone:** "123" → Phone error
- **Invalid postal:** "123" → Postal error

---

## Test Payment Methods

### 1. Credit/Debit Card
**Test Card Details:**
```
Name:   JOHN DOE
Number: 4532 1234 5678 9010
Expiry: 12/25
CVV:    123
```

**Watch for:**
- ✓ Card preview updates as you type
- ✓ Number formats with spaces automatically
- ✓ Expiry formats to MM/YY automatically
- ✓ Card preview shows all entered details

### 2. UPI (Just Select)
- No additional details needed
- Message shown: "Select this method for UPI payment"

### 3. Digital Wallet
- Just select the option
- Redirects to wallet in real system

### 4. Net Banking
- Just select the option
- Shows bank list in real system

### 5. Cash on Delivery
- Select this option
- No payment details needed

---

## Order Summary Testing

### Verify Calculations:
1. Add items with prices
2. Calculate expected subtotal
3. Select a promo code (e.g., SAVE10)
4. Check: `Discount = Subtotal × (Discount % / 100)`
5. Check: `Tax = (Subtotal - Discount) × 5 / 100`
6. Check: `Total = Subtotal - Discount + Tax`

**Example with SAVE20 on ₹1000:**
- Subtotal: ₹1000
- Discount: ₹200 (20% of 1000)
- Taxable: ₹800
- Tax (5%): ₹40
- **Final Total: ₹840** ✓

---

## Form Validation Tests

### Shipping Address:
- [ ] Try submitting with empty name → Error: "Name is required"
- [ ] Try with invalid email → Error: "Valid email is required"
- [ ] Try with short phone (< 10 digits) → Error shown
- [ ] Try with incomplete address → Error shown
- [ ] Fill all fields correctly → No errors ✓

### Card Details:
- [ ] Card name with single word → Error shown
- [ ] Card number < 13 digits → Error shown
- [ ] Card number > 16 digits → Won't accept
- [ ] Expiry not MM/YY format → Error shown
- [ ] Month > 12 in expiry → Error shown
- [ ] CVV with letters → Won't accept
- [ ] All correct → No errors ✓

---

## Visual Testing

### Progress Indicator:
- [ ] Shows 3 steps: Review Order → Shipping → Payment
- [ ] Step 1 and 2 are highlighted (active)
- [ ] Step 3 is grayed out

### Card Preview (for Credit Card):
- [ ] Card displays with purple gradient
- [ ] Card chip icon visible
- [ ] Updates in real-time as you type
- [ ] Shows cardholder name
- [ ] Shows formatted card number
- [ ] Shows expiry date

### Security Section:
- [ ] Shows 3 security badges
- [ ] Shows "100% Payment Secure" guarantee
- [ ] Icons are visible and colored green

---

## Responsive Testing

### Desktop (1024px+):
- [ ] Main form on left, sidebar on right
- [ ] 2-column grid for payment methods
- [ ] Full width inputs

### Tablet (768px - 1024px):
- [ ] Form and sidebar stack vertically
- [ ] Still readable and functional

### Mobile (< 768px):
- [ ] Single column layout
- [ ] 1-column payment methods grid
- [ ] Touch-friendly button sizes
- [ ] Form inputs full width

---

## Dark Mode Testing

### Visual Checks:
- [ ] Text is readable on dark background
- [ ] Input fields have proper contrast
- [ ] Card preview has good visibility
- [ ] Error messages are visible in red
- [ ] Success messages are visible in green

---

## Error Scenarios to Test

### Navigation:
- [ ] Click "Back to Cart" → Returns to cart page
- [ ] Fill everything → Click "Complete Payment" → Success message

### Validation:
- [ ] Submit without shipping address → Error toast
- [ ] Submit with invalid card (if card selected) → Error toast
- [ ] Submit without selecting payment method → Continue to processing

### Promo Code:
- [ ] Enter invalid code → Red error message
- [ ] Enter valid code → Green success message
- [ ] Apply same code twice → Works correctly
- [ ] Apply different code → Updates discount

---

## Success Flow

1. ✓ Fill shipping address completely
2. ✓ Enter valid promo code (optional)
3. ✓ Select payment method
4. ✓ If card selected: Enter valid card details
5. ✓ Click "Complete Payment"
6. ✓ See "Processing your payment..." message
7. ✓ See success message: "Order placed successfully!"
8. ✓ Redirected to home page after 2 seconds
9. ✓ Cart is empty

---

## Known Test Results

### When Everything Works:
- Page loads without errors
- All sections display correctly
- Promo codes apply and calculate correctly
- Form validation works as expected
- Card preview updates in real-time
- Payment processes successfully
- Cart clears after order
- Redirects to home page

### Common Issues to Check:
1. Is currentUserId set? (Check console)
2. Are products loaded? (Should see items in order)
3. Is cart populated? (Should have items to checkout)
4. Are event listeners attached? (Card preview should update)
5. Is updatePaymentSummary() called? (Sidebar should show totals)

---

## Console Debugging

Open browser console (F12) and check for:
```javascript
// Check if payment data is set
console.log(checkoutData);

// Check if promo applied
console.log(promoData);

// Check if shipping form valid
console.log(document.getElementById('shipName').value);

// Check all form values before payment
console.log({
  shippingAddress: checkoutData.shippingAddress,
  paymentMethod: checkoutData.paymentMethod,
  finalTotal: checkoutData.finalTotal
});
```

---

## Success Checklist ✅

- [ ] Payment page loads without errors
- [ ] Order summary displays correctly
- [ ] Shipping form validates properly
- [ ] Promo codes apply and calculate correctly
- [ ] Payment methods display all 5 options
- [ ] Card preview works (for credit card)
- [ ] Card formatting works (spaces, slashes)
- [ ] Order total updates correctly
- [ ] Security badges are visible
- [ ] Page is responsive on all devices
- [ ] Dark mode works properly
- [ ] Payment processes successfully
- [ ] Order is created in backend

---

**Happy Testing! 🎉**
