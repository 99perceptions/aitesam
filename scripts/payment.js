// ===== PAYMENT SYSTEM JAVASCRIPT =====

// Payment data structure
let paymentData = {
    plan: '',
    billing: 'monthly',
    paymentMethod: 'card',
    amount: 0,
    currency: 'USD'
};

// Initialize payment system
document.addEventListener('DOMContentLoaded', function() {
    initializePaymentSystem();
    setupEventListeners();
    setupFormValidation();
    setupCardFormatting();
});

// Initialize payment system
function initializePaymentSystem() {
    // Get plan data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan') || 'Premium';
    
    // Set initial payment data
    paymentData.plan = plan;
    loadPlanData(plan);
    
    // Show current step
    updateStepProgress(1);
    
    console.log('Payment system initialized for plan:', plan);
}

// Setup event listeners
function setupEventListeners() {
    // Payment method tabs
    const methodTabs = document.querySelectorAll('.method-tab');
    methodTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const method = this.getAttribute('data-method');
            selectPaymentMethod(method);
        });
    });
    
    // Billing toggle
    const billingRadios = document.querySelectorAll('input[name="billing"]');
    billingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            paymentData.billing = this.value;
            updatePricing();
            updateOrderSummary();
        });
    });
    
    // Form validation on input
    const formInputs = document.querySelectorAll('.payment-form input');
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            validateField(this);
        });
        
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
    
    // Close modal on outside click
    document.getElementById('success-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeSuccessModal();
        }
    });
}

// Load plan data
function loadPlanData(planName) {
    const plans = {
        'Basic': {
            monthly: 29,
            annual: 278, // Save 20%
            features: [
                'Access to all monthly workshops',
                'Community forum access',
                'Basic resource library',
                'Workshop recordings (30 days)',
                'Email support'
            ]
        },
        'Premium': {
            monthly: 79,
            annual: 758, // Save 20%
            features: [
                'Everything in Basic',
                'Private community access',
                'Priority workshop registration',
                'Lifetime workshop recordings',
                'Premium resource library',
                'Monthly group coaching call',
                'WhatsApp support',
                'Early access to new content'
            ]
        },
        'Elite': {
            monthly: 149,
            annual: 1430, // Save 20%
            features: [
                'Everything in Premium',
                '2 one-on-one consultations/month',
                'VIP community access',
                'Exclusive masterclasses',
                'Personalized learning path',
                'Priority support (24/7)',
                'Access to premium speakers',
                'Custom content requests'
            ]
        }
    };
    
    const plan = plans[planName];
    if (plan) {
        paymentData.amount = plan.monthly;
        updatePlanSummary(planName, plan);
        updateOrderSummary();
    }
}

// Update plan summary
function updatePlanSummary(planName, plan) {
    document.getElementById('selected-plan-name').textContent = `${planName} Plan`;
    document.getElementById('selected-plan-price').innerHTML = `
        <span class="amount">$${plan.monthly}</span>
        <span class="period">/month</span>
    `;
    
    // Update features list
    const featuresList = document.getElementById('selected-plan-features').querySelector('ul');
    featuresList.innerHTML = plan.features.map(feature => 
        `<li><i class="fas fa-check"></i> ${feature}</li>`
    ).join('');
}

// Select payment method
function selectPaymentMethod(method) {
    // Update active tab
    document.querySelectorAll('.method-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-method="${method}"]`).classList.add('active');
    
    // Show corresponding payment form
    document.querySelectorAll('.payment-method-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${method}-payment`).classList.add('active');
    
    paymentData.paymentMethod = method;
}

// Update pricing based on billing cycle
function updatePricing() {
    const plans = {
        'Basic': { monthly: 29, annual: 278 },
        'Premium': { monthly: 79, annual: 758 },
        'Elite': { monthly: 149, annual: 1430 }
    };
    
    const plan = plans[paymentData.plan];
    if (plan) {
        const amount = paymentData.billing === 'annual' ? plan.annual : plan.monthly;
        paymentData.amount = amount;
        
        // Update displays
        const priceElement = document.getElementById('selected-plan-price');
        const periodText = paymentData.billing === 'annual' ? '/year' : '/month';
        priceElement.innerHTML = `
            <span class="amount">$${amount}</span>
            <span class="period">${periodText}</span>
        `;
    }
}

// Update order summary
function updateOrderSummary() {
    const summaryItem = document.querySelector('.summary-item .item-price');
    const totalAmount = document.querySelector('.total-amount');
    
    if (paymentData.billing === 'annual') {
        summaryItem.textContent = `$${paymentData.amount}/year`;
        totalAmount.textContent = `$${paymentData.amount}.00`;
    } else {
        summaryItem.textContent = `$${paymentData.amount}/month`;
        totalAmount.textContent = `$${paymentData.amount}.00`;
    }
}

// Proceed to payment step
function proceedToPayment() {
    // Validate current step
    if (!validatePlanStep()) {
        return;
    }
    
    // Move to next step
    document.getElementById('step-1').classList.remove('active');
    document.getElementById('step-2').classList.add('active');
    
    updateStepProgress(2);
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Go back to plan step
function goBackToPlan() {
    document.getElementById('step-2').classList.remove('active');
    document.getElementById('step-1').classList.add('active');
    
    updateStepProgress(1);
}

// Update step progress indicator
function updateStepProgress(step) {
    document.querySelectorAll('.step').forEach((stepEl, index) => {
        const stepNumber = index + 1;
        stepEl.classList.remove('active', 'completed');
        
        if (stepNumber === step) {
            stepEl.classList.add('active');
        } else if (stepNumber < step) {
            stepEl.classList.add('completed');
        }
    });
}

// Validate plan step
function validatePlanStep() {
    const billing = document.querySelector('input[name="billing"]:checked');
    if (!billing) {
        showError('Please select a billing option');
        return false;
    }
    return true;
}

// Setup form validation
function setupFormValidation() {
    // Add validation attributes
    const inputs = document.querySelectorAll('#card-payment-form input');
    inputs.forEach(input => {
        const fieldName = input.name;
        input.setAttribute('data-validate', getValidationRules(fieldName));
    });
}

// Get validation rules for field
function getValidationRules(fieldName) {
    const rules = {
        'cardNumber': 'required|credit_card',
        'expiryDate': 'required|expiry',
        'cvv': 'required|cvv',
        'firstName': 'required|min:2',
        'lastName': 'required|min:2',
        'email': 'required|email',
        'address': 'required|min:5',
        'city': 'required|min:2',
        'state': 'required',
        'zip': 'required|zip'
    };
    
    return rules[fieldName] || 'required';
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    const rules = field.getAttribute('data-validate')?.split('|') || ['required'];
    
    // Remove existing error states
    field.classList.remove('error', 'valid');
    
    for (const rule of rules) {
        const [ruleName, ruleValue] = rule.split(':');
        
        if (ruleName === 'required' && !value) {
            showFieldError(field, 'This field is required');
            return false;
        }
        
        if (ruleName === 'email' && value && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
        
        if (ruleName === 'credit_card' && value && !isValidCardNumber(value)) {
            showFieldError(field, 'Please enter a valid card number');
            return false;
        }
        
        if (ruleName === 'expiry' && value && !isValidExpiry(value)) {
            showFieldError(field, 'Please enter a valid expiry date');
            return false;
        }
        
        if (ruleName === 'cvv' && value && !isValidCVV(value)) {
            showFieldError(field, 'Please enter a valid CVV');
            return false;
        }
    }
    
    field.classList.add('valid');
    return true;
}

// Show field error
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

// Setup card number formatting
function setupCardFormatting() {
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            let formattedValue = '';
            
            // Format with spaces
            for (let i = 0; i < value.length; i++) {
                if (i > 0 && i % 4 === 0) {
                    formattedValue += ' ';
                }
                formattedValue += value[i];
            }
            
            e.target.value = formattedValue;
            
            // Detect card type
            detectCardType(value);
        });
    }
    
    // Setup expiry date formatting
    const expiryInput = document.getElementById('expiry-date');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            
            e.target.value = value;
        });
    }
}

// Detect card type
function detectCardType(cardNumber) {
    const cardIcons = document.querySelectorAll('.card-icons i');
    
    // Remove active class from all icons
    cardIcons.forEach(icon => icon.classList.remove('active'));
    
    // Detect card type
    if (cardNumber.startsWith('4')) {
        document.querySelector('[data-brand="visa"]').classList.add('active');
    } else if (cardNumber.match(/^5[1-5]/)) {
        document.querySelector('[data-brand="mastercard"]').classList.add('active');
    } else if (cardNumber.startsWith('3')) {
        document.querySelector('[data-brand="amex"]').classList.add('active');
    } else if (cardNumber.match(/^6/)) {
        document.querySelector('[data-brand="discover"]').classList.add('active');
    }
}

// Validation functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidCardNumber(cardNumber) {
    // Remove spaces and check if it's a valid card number using Luhn algorithm
    const cleanNumber = cardNumber.replace(/\s/g, '');
    return /^\d{13,19}$/.test(cleanNumber) && luhnCheck(cleanNumber);
}

function isValidExpiry(expiry) {
    const match = expiry.match(/^(\d{2})\/(\d{2})$/);
    if (!match) return false;
    
    const month = parseInt(match[1]);
    const year = parseInt('20' + match[2]);
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    
    if (month < 1 || month > 12) return false;
    if (year < currentYear || (year === currentYear && month < currentMonth)) return false;
    
    return true;
}

function isValidCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}

// Luhn algorithm for card validation
function luhnCheck(cardNumber) {
    let sum = 0;
    let alternate = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let n = parseInt(cardNumber.charAt(i), 10);
        
        if (alternate) {
            n *= 2;
            if (n > 9) {
                n = (n % 10) + 1;
            }
        }
        
        sum += n;
        alternate = !alternate;
    }
    
    return (sum % 10) === 0;
}

// Process payment
function processPayment() {
    // Validate payment form
    if (!validatePaymentForm()) {
        return;
    }
    
    // Show processing step
    document.getElementById('step-2').classList.remove('active');
    document.getElementById('step-3').classList.add('active');
    
    updateStepProgress(3);
    
    // Simulate payment processing
    processPaymentAsync();
}

// Validate payment form
function validatePaymentForm() {
    const form = document.getElementById('card-payment-form');
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showError('Please fix the errors above before proceeding.');
        return false;
    }
    
    // Check terms acceptance (if you add a terms checkbox)
    const termsCheckbox = document.getElementById('terms');
    if (termsCheckbox && !termsCheckbox.checked) {
        showError('Please accept the terms and conditions.');
        return false;
    }
    
    return true;
}

// Process payment asynchronously
async function processPaymentAsync() {
    try {
        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Simulate payment success/failure (90% success rate for demo)
        const isSuccess = Math.random() > 0.1;
        
        if (isSuccess) {
            // Generate transaction ID
            const transactionId = 'TXN' + Date.now();
            
            // Show success
            showSuccessModal(transactionId);
            
            // In real implementation, you would:
            // 1. Process payment with your payment processor
            // 2. Handle webhooks for confirmation
            // 3. Update user account
            // 4. Send confirmation email
            // 5. Log transaction
            
        } else {
            throw new Error('Payment failed');
        }
        
    } catch (error) {
        // Handle payment failure
        showError('Payment failed. Please try again or use a different payment method.');
        
        // Go back to payment step
        setTimeout(() => {
            document.getElementById('step-3').classList.remove('active');
            document.getElementById('step-2').classList.add('active');
            updateStepProgress(2);
        }, 2000);
    }
}

// Process PayPal payment
function processPayPalPayment() {
    // In real implementation, redirect to PayPal or use PayPal SDK
    console.log('Processing PayPal payment for:', paymentData);
    
    // Simulate PayPal redirect
    setTimeout(() => {
        showError('PayPal integration coming soon. Please use card payment for now.');
    }, 1000);
}

// Process Apple Pay payment
function processApplePayPayment() {
    // In real implementation, use Apple Pay SDK
    console.log('Processing Apple Pay for:', paymentData);
    
    setTimeout(() => {
        showError('Apple Pay integration coming soon. Please use card payment for now.');
    }, 1000);
}

// Process Google Pay payment
function processGooglePayPayment() {
    // In real implementation, use Google Pay SDK
    console.log('Processing Google Pay for:', paymentData);
    
    setTimeout(() => {
        showError('Google Pay integration coming soon. Please use card payment for now.');
    }, 1000);
}

// Show success modal
function showSuccessModal(transactionId) {
    // Update transaction ID
    document.getElementById('transaction-id').textContent = transactionId;
    
    // Show modal
    const modal = document.getElementById('success-modal');
    modal.classList.add('show');
    
    // In real implementation, you would:
    // - Send confirmation email
    // - Update user account status
    // - Log successful transaction
    // - Redirect to dashboard after delay
    
    console.log('Payment successful:', {
        transactionId,
        plan: paymentData.plan,
        amount: paymentData.amount,
        method: paymentData.paymentMethod
    });
}

// Close success modal
function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('show');
}

// Download receipt
function downloadReceipt() {
    // In real implementation, generate and download PDF receipt
    console.log('Downloading receipt for transaction:', document.getElementById('transaction-id').textContent);
    
    // For demo, show success message
    alert('Receipt download would start here. Check your downloads folder.');
}

// Utility functions
function showError(message) {
    // Create or update error message
    let errorElement = document.querySelector('.payment-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'payment-error';
        document.querySelector('.payment-form-section').appendChild(errorElement);
    }
    
    errorElement.innerHTML = `
        <div class="error-alert">
            <i class="fas fa-exclamation-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Scroll to error
    errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Remove error after 5 seconds
    setTimeout(() => {
        if (errorElement.parentNode) {
            errorElement.remove();
        }
    }, 5000);
}

// Integration functions for real payment processors
function initializeStripe() {
    // Initialize Stripe Elements for card input
    // const stripe = Stripe('pk_test_...'); // Your publishable key
    
    const elements = stripe.elements();
    
    const cardElement = elements.create('card', {
        style: {
            base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                    color: '#aab7c4',
                },
            },
            invalid: {
                color: '#9e2146',
            },
        },
    });
    
    cardElement.mount('#card-element');
    
    // Handle real-time validation errors from the card Element
    cardElement.on('change', ({error}) => {
        if (error) {
            showError(error.message);
        }
    });
}

function processStripePayment() {
    // Process payment with Stripe
    stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
            name: document.getElementById('first-name').value + ' ' + document.getElementById('last-name').value,
            email: document.getElementById('email').value,
        },
    }).then(function(result) {
        if (result.error) {
            showError(result.error.message);
        } else {
            // Send paymentMethod.id to your server
            // fetch('/api/pay', {
            //     method: 'POST',
            //     headers: {'Content-Type': 'application/json'},
            //     body: JSON.stringify({
            //         payment_method_id: result.paymentMethod.id,
            //         amount: paymentData.amount * 100, // Amount in cents
            //         currency: paymentData.currency
            //     })
            // });
        }
    });
}

// Export functions for use in other scripts
window.PaymentSystem = {
    initializePaymentSystem,
    proceedToPayment,
    processPayment,
    selectPaymentMethod,
    showSuccessModal
};

// Add error styling
const errorStyles = `
    .payment-error {
        margin-bottom: 1rem;
    }
    
    .error-alert {
        background: #fee;
        color: #c53030;
        padding: 1rem;
        border-radius: 8px;
        border: 1px solid #fed7d7;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .form-group .error-message {
        color: #c53030;
        font-size: 0.875rem;
        margin-top: 0.25rem;
    }
    
    .input-with-icon input.error {
        border-color: #c53030;
        box-shadow: 0 0 0 1px #c53030;
    }
    
    .form-group input.valid {
        border-color: #48bb78;
    }
`;

// Add error styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = errorStyles;
document.head.appendChild(styleSheet);