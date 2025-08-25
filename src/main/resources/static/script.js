// Enhanced ATM Application JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let currentAccount = null;
    let isLoading = false;

    // --- Screen Elements ---
    const loginScreen = document.getElementById('login-screen');
    const mainMenuScreen = document.getElementById('main-menu');

    // --- Login Elements ---
    const accountNumberInput = document.getElementById('account-number-input');
    const pinInput = document.getElementById('pin-input');
    const loginBtn = document.getElementById('login-btn');
    const loginMessage = document.getElementById('login-message');

    // --- Main Menu Elements ---
    const balanceDisplay = document.getElementById('balance-display');
    const limitDisplay = document.getElementById('limit-display');
    const accountNumberDisplay = document.getElementById('account-number-display');
    const amountInput = document.getElementById('amount-input');
    const depositBtn = document.getElementById('deposit-btn');
    const withdrawBtn = document.getElementById('withdraw-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const transactionMessage = document.getElementById('transaction-message');

    // --- Enhanced API Helper ---
    const api = {
        async post(url, body) {
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body),
                });
                
                if (!response.ok) {
                    let errorMessage = 'An unknown error occurred.';
                    try {
                        const errorData = await response.json();
                        errorMessage = errorData.message || errorData.error || errorMessage;
                    } catch (e) {
                        errorMessage = `Server error: ${response.status} ${response.statusText}`;
                    }
                    throw new Error(errorMessage);
                }
                return response.json();
            } catch (error) {
                if (error.name === 'TypeError' && error.message.includes('fetch')) {
                    throw new Error('Network error. Please check your connection.');
                }
                throw error;
            }
        },
        
        async get(url) {
            try {
                const response = await fetch(url);
                
                if (!response.ok) {
                    let errorMessage = 'Could not fetch data.';
                    try {
                        const errorData = await response.json();
                        errorMessage = errorData.message || errorData.error || errorMessage;
                    } catch (e) {
                        errorMessage = `Server error: ${response.status} ${response.statusText}`;
                    }
                    throw new Error(errorMessage);
                }
                return response.json();
            } catch (error) {
                if (error.name === 'TypeError' && error.message.includes('fetch')) {
                    throw new Error('Network error. Please check your connection.');
                }
                throw error;
            }
        },
    };

    // --- Enhanced UI Update Functions ---
    const updateDisplay = () => {
        if (currentAccount) {
            accountNumberDisplay.textContent = currentAccount.accountNumber;
            balanceDisplay.textContent = `$${currentAccount.balance.toFixed(2)}`;
            
            // Calculate and display the remaining daily withdrawal limit
            const remainingLimit = currentAccount.dailyWithdrawalLimit - currentAccount.todaysWithdrawals;
            limitDisplay.textContent = `$${remainingLimit.toFixed(2)}`;
        }
    };

    const showMessage = (element, text, isError = false) => {
        element.textContent = text;
        element.className = isError ? 'message error' : 'message success';
        
        // Auto-clear success messages after 5 seconds
        if (!isError) {
            setTimeout(() => {
                if (element.textContent === text) {
                    element.textContent = '';
                    element.className = 'message';
                }
            }, 5000);
        }
    };

    const clearInputsAndMessages = () => {
        accountNumberInput.value = '';
        pinInput.value = '';
        amountInput.value = '';
        loginMessage.textContent = '';
        loginMessage.className = 'message';
        transactionMessage.textContent = '';
        transactionMessage.className = 'message';
    };

    const setLoadingState = (loading) => {
        isLoading = loading;
        const buttons = [loginBtn, depositBtn, withdrawBtn, logoutBtn];
        const inputs = [accountNumberInput, pinInput, amountInput];
        
        buttons.forEach(btn => {
            if (btn) {
                btn.disabled = loading;
                if (loading) {
                    btn.classList.add('loading');
                } else {
                    btn.classList.remove('loading');
                }
            }
        });
        
        inputs.forEach(input => {
            if (input) {
                input.disabled = loading;
            }
        });
    };

    // --- Enhanced Input Validation ---
    const validateAccountNumber = (accountNumber) => {
        if (!accountNumber || accountNumber.trim() === '') {
            return 'Please enter an account number.';
        }
        if (!/^\d+$/.test(accountNumber)) {
            return 'Account number must contain only digits.';
        }
        if (accountNumber.length < 6 || accountNumber.length > 12) {
            return 'Account number must be between 6 and 12 digits.';
        }
        return null;
    };

    const validatePin = (pin) => {
        if (!pin || pin.trim() === '') {
            return 'Please enter your PIN.';
        }
        if (!/^\d{4}$/.test(pin)) {
            return 'PIN must be exactly 4 digits.';
        }
        return null;
    };

    const validateAmount = (amount) => {
        if (isNaN(amount) || amount <= 0) {
            return 'Please enter a valid positive amount.';
        }
        if (amount > 10000) {
            return 'Amount cannot exceed $10,000 per transaction.';
        }

        return null;
    };

    // --- Enhanced Event Handlers ---
    const handleLogin = async () => {
        if (isLoading) return;

        const accountNumber = accountNumberInput.value.trim();
        const pin = pinInput.value.trim();

        // Validate inputs
        const accountError = validateAccountNumber(accountNumber);
        if (accountError) {
            showMessage(loginMessage, accountError, true);
            accountNumberInput.focus();
            return;
        }

        const pinError = validatePin(pin);
        if (pinError) {
            showMessage(loginMessage, pinError, true);
            pinInput.focus();
            return;
        }

        setLoadingState(true);

        try {
            await api.post('/api/auth', { accountNumber, pin });
            currentAccount = await api.get(`/api/accounts/${accountNumber}`);

            loginScreen.style.display = 'none';
            mainMenuScreen.style.display = 'block';
            updateDisplay();
            clearInputsAndMessages();

            // Focus on amount input for better UX
            setTimeout(() => amountInput.focus(), 100);

        } catch (error) {
            showMessage(loginMessage, error.message, true);
            pinInput.value = ''; // Clear PIN for security
            pinInput.focus();
        } finally {
            setLoadingState(false);
        }
    };

    const handleTransaction = async (type) => {
        if (isLoading) return;

        const amount = parseFloat(amountInput.value);

        const amountError = validateAmount(amount);
        if (amountError) {
            showMessage(transactionMessage, amountError, true);
            amountInput.focus();
            return;
        }

        setLoadingState(true);

        try {
            const url = `/api/accounts/${currentAccount.accountNumber}/${type}`;
            const updatedAccount = await api.post(url, { amount });

            currentAccount = updatedAccount;
            updateDisplay();
            showMessage(transactionMessage, `${type.charAt(0).toUpperCase() + type.slice(1)} successful!`, false);
            amountInput.value = '';
            amountInput.focus();

        } catch (error) {
            showMessage(transactionMessage, error.message, true);
        } finally {
            setLoadingState(false);
        }
    };

    const handleLogout = () => {
        if (isLoading) return;

        currentAccount = null;
        mainMenuScreen.style.display = 'none';
        loginScreen.style.display = 'block';
        clearInputsAndMessages();

        // Focus on account number input
        setTimeout(() => accountNumberInput.focus(), 100);
    };

    // --- Enhanced Event Listeners ---
    loginBtn.addEventListener('click', handleLogin);

    // Enhanced keyboard support
    accountNumberInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            if (accountNumberInput.value.trim()) {
                pinInput.focus();
            }
        }
    });

    pinInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            handleLogin();
        }
    });

    amountInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            // Default to deposit on Enter
            handleTransaction('deposit');
        }
    });

    depositBtn.addEventListener('click', () => handleTransaction('deposit'));
    withdrawBtn.addEventListener('click', () => handleTransaction('withdraw'));
    logoutBtn.addEventListener('click', handleLogout);

    // --- Enhanced Input Formatting ---
    amountInput.addEventListener("input", (event) => {
        const input = event.target;
        let value = input.value;
        const originalCursorPosition = input.selectionStart;

        // Remove any non-digit and non-decimal characters
        let newValue = value.replace(/[^0-9.]/g, "");

        // Ensure only one decimal point
        const parts = newValue.split(".");
        if (parts.length > 2) {
            newValue = parts[0] + "." + parts.slice(1).join("");
        }

        // Limit to 2 decimal places after the decimal point
        if (parts[1] && parts[1].length > 2) {
            newValue = parts[0] + "." + parts[1].substring(0, 2);
        }

        if (value !== newValue) {
            input.value = newValue;
            // Adjust cursor position if characters were removed before the cursor
            const charsRemoved = value.length - newValue.length;
            input.setSelectionRange(originalCursorPosition - charsRemoved, originalCursorPosition - charsRemoved);
        }
    });

    amountInput.addEventListener("blur", (event) => {
        let value = event.target.value;
        if (value && !value.includes(".")) {
            event.target.value = parseFloat(value).toFixed(2);
        }
    });

    // --- Accessibility Enhancements ---
    // Add ARIA labels for screen readers
    accountNumberInput.setAttribute('aria-label', 'Account Number');
    pinInput.setAttribute('aria-label', 'PIN');
    amountInput.setAttribute('aria-label', 'Transaction Amount');

    // Focus management
    accountNumberInput.focus();

    // --- Error Recovery ---
    window.addEventListener('online', () => {
        if (loginMessage.textContent.includes('Network error')) {
            loginMessage.textContent = '';
            loginMessage.className = 'message';
        }
        if (transactionMessage.textContent.includes('Network error')) {
            transactionMessage.textContent = '';
            transactionMessage.className = 'message';
        }
    });

    window.addEventListener('offline', () => {
        showMessage(loginMessage, 'You are offline. Please check your internet connection.', true);
    });
});