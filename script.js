document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle (Dark / Light mode)
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    function updateThemeButton(isDark) {
        if (!themeToggle) return;
        themeToggle.textContent = isDark ? '☀ โหมดสว่าง' : '☾ โหมดมืด';
    }

    const savedTheme = localStorage.getItem('theme') || 'light';
    const isInitialDark = savedTheme === 'dark';
    if (isInitialDark) {
        root.setAttribute('data-theme', 'dark');
    } else {
        root.removeAttribute('data-theme');
    }
    updateThemeButton(isInitialDark);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = root.getAttribute('data-theme') === 'dark';
            if (isDark) {
                root.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                updateThemeButton(false);
            } else {
                root.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                updateThemeButton(true);
            }
        });
    }

    // Contact form validation
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = [
        {
            input: document.getElementById('fullName'),
            error: document.getElementById('fullNameError'),
            label: 'ชื่อ-นามสกุล'
        },
        {
            input: document.getElementById('email'),
            error: document.getElementById('emailError'),
            label: 'อีเมล',
            isEmail: true
        },
        {
            input: document.getElementById('subject'),
            error: document.getElementById('subjectError'),
            label: 'หัวข้อ'
        },
        {
            input: document.getElementById('message'),
            error: document.getElementById('messageError'),
            label: 'ข้อความ'
        }
    ];

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(field) {
        const value = field.input.value.trim();

        if (!value) {
            field.input.classList.add('input-error');
            field.error.textContent = `กรุณากรอก${field.label}`;
            return false;
        }

        if (field.isEmail && !emailPattern.test(value)) {
            field.input.classList.add('input-error');
            field.error.textContent = 'กรุณากรอกรูปแบบอีเมลให้ถูกต้อง';
            return false;
        }

        field.input.classList.remove('input-error');
        field.error.textContent = '';
        return true;
    }

    fields.forEach((field) => {
        field.input.addEventListener('input', () => {
            if (field.input.classList.contains('input-error')) {
                validateField(field);
            }
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let isAllValid = true;
        let firstInvalidInput = null;

        fields.forEach((field) => {
            const valid = validateField(field);
            if (!valid) {
                isAllValid = false;
                if (!firstInvalidInput) {
                    firstInvalidInput = field.input;
                }
            }
        });

        if (!isAllValid) {
            if (firstInvalidInput) {
                firstInvalidInput.focus();
            }
            return;
        }

        alert('ส่งข้อความเสร็จสิ้น');
        form.reset();
    });
});
