const scrollTopBtn = document.querySelector('#scroll-top');

window.onscroll = () => {
    if (!scrollTopBtn) {
        return;
    }

    if (window.scrollY > 60) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
};

function loader() {
    document.querySelector('.loader-container').classList.add('fade-out');
}

function fadeOut() {
    setTimeout(loader, 1200);
}

window.onload = fadeOut;

const orderForm = document.querySelector('#order-form');
const feedback = document.querySelector('#order-feedback');
const foodInput = document.querySelector('#food-name');
const orderModal = document.querySelector('#order-modal');
const orderModalText = document.querySelector('#order-modal-text');
const closeModalBtn = document.querySelector('#order-modal-close');
const okModalBtn = document.querySelector('#order-modal-ok');

function showOrderModal(message) {
    if (!orderModal || !orderModalText) {
        return;
    }

    orderModalText.textContent = message;
    orderModal.classList.add('active');
    orderModal.setAttribute('aria-hidden', 'false');
}

function closeOrderModal() {
    if (!orderModal) {
        return;
    }

    orderModal.classList.remove('active');
    orderModal.setAttribute('aria-hidden', 'true');
}

if (orderForm) {
    const phoneField = document.querySelector('#customer-phone');
    const submitButton = orderForm.querySelector('button[type="submit"]');

    if (phoneField) {
        phoneField.addEventListener('input', () => {
            phoneField.value = phoneField.value.replace(/\D/g, '').slice(0, 10);
        });
    }

    orderForm.addEventListener('input', () => {
        if (feedback) {
            feedback.textContent = '';
            feedback.classList.remove('success');
        }
    });

    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!orderForm.checkValidity()) {
            orderForm.reportValidity();
            if (feedback) {
                feedback.textContent = 'Please complete all required fields correctly before confirming your order.';
                feedback.classList.remove('success');
            }
            return;
        }

        const name = document.querySelector('#customer-name').value.trim();
        const email = document.querySelector('#customer-email').value.trim();
        const phone = document.querySelector('#customer-phone').value.trim();
        const food = document.querySelector('#food-name').value.trim();
        const address = document.querySelector('#customer-address').value.trim();

        if (!name || !email || !phone || !food || !address) {
            if (feedback) {
                feedback.textContent = 'Please fill in all fields before confirming your order.';
                feedback.classList.remove('success');
            }
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            if (feedback) {
                feedback.textContent = 'Phone number must be exactly 10 digits.';
                feedback.classList.remove('success');
            }
            return;
        }

        if (feedback) {
            feedback.textContent = 'Processing your order...';
            feedback.classList.add('success');
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Placing Order...';
        }

        setTimeout(() => {
            showOrderModal('Thank you, ' + name + '! Your order for ' + food + ' is complete. We will contact you at ' + phone + ' and ' + email + '.');
            orderForm.reset();
            if (feedback) {
                feedback.textContent = 'Order completed successfully.';
                feedback.classList.add('success');
            }
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = 'Confirm Order';
            }
        }, 700);
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeOrderModal);
}

if (okModalBtn) {
    okModalBtn.addEventListener('click', closeOrderModal);
}

if (orderModal) {
    orderModal.addEventListener('click', (event) => {
        if (event.target === orderModal) {
            closeOrderModal();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && orderModal && orderModal.classList.contains('active')) {
        closeOrderModal();
    }
});

document.querySelectorAll('a[href="#order"]').forEach((link) => {
    link.addEventListener('click', () => {
        const cardTitle = link.closest('.box')?.querySelector('h3')?.textContent?.trim();
        if (cardTitle && foodInput) {
            foodInput.value = cardTitle;
        }
    });
});