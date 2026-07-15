// Landing nav scroll effect
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('landingNav');
            if (window.scrollY > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        });

        function showLanding() {
            hideAll();
            document.getElementById('landingPage').style.display = 'block';
            window.scrollTo(0, 0);
        }

        function showLogin() {
            hideAll();
            document.getElementById('loginPage').classList.add('active');
        }

        function showRegister() {
            hideAll();
            document.getElementById('registerPage').classList.add('active');
        }

        function showDashboard() {
            hideAll();
            document.getElementById('dashboard').classList.add('active');
        }

        function hideAll() {
            document.getElementById('landingPage').style.display = 'none';
            document.getElementById('loginPage').classList.remove('active');
            document.getElementById('registerPage').classList.remove('active');
            document.getElementById('dashboard').classList.remove('active');
        }

        function handleLogin(e) {
            e.preventDefault();
            showToast('Welcome back, John!');
            setTimeout(showDashboard, 800);
        }

        function handleRegister(e) {
            e.preventDefault();
            showToast('Account created successfully!');
            setTimeout(showDashboard, 800);
        }

        function logout() {
            showToast('Logged out successfully');
            setTimeout(showLanding, 800);
        }

        function setDashTab(el, tab) {
            document.querySelectorAll('.dash-nav-item').forEach(i => i.classList.remove('active'));
            if (el) el.classList.add('active');
            // In a real app, this would switch between dashboard views
        }

        function cleanText(action) {
            const textarea = document.getElementById('textInput');
            let text = textarea.value;
            if (!text) { showToast('Please enter some text first', 'error'); return; }
            
            switch(action) {
                case 'spaces': text = text.replace(/\\s+/g, ' ').trim(); break;
                case 'lines': text = text.replace(/\\n\\s*\\n+/g, '\\n\\n').trim(); break;
                case 'duplicates': text = [...new Set(text.split('\\n'))].join('\\n'); break;
                case 'quotes': text = text.replace(/[""''']/g, '"').replace(/[''']/g, "'"); break;
                case 'encoding': text = text.normalize('NFC'); break;
                case 'lowercase': text = text.toLowerCase(); break;
                case 'uppercase': text = text.toUpperCase(); break;
                case 'all':
                    text = text.replace(/\\s+/g, ' ').replace(/\\n\\s*\\n+/g, '\\n\\n').trim();
                    text = text.replace(/[""''']/g, '"').replace(/[''']/g, "'");
                    break;
            }
            textarea.value = text;
            updateStats();
            showToast('Text cleaned successfully!');
        }

        function updateStats() {
            const text = document.getElementById('textInput').value;
            document.getElementById('charCount').textContent = text.length.toLocaleString();
            document.getElementById('wordCount').textContent = text.trim() ? text.trim().split(/\\s+/).length.toLocaleString() : '0';
            document.getElementById('lineCount').textContent = text.trim() ? text.split('\\n').length.toLocaleString() : '0';
        }

        document.getElementById('textInput').addEventListener('input', updateStats);

        function showPaymentModal() {
            document.getElementById('paymentModal').classList.add('active');
        }

        function processPayment() {
            document.getElementById('paymentModal').classList.remove('active');
            showToast('Payment successful! Welcome to Pro.');
        }

        document.getElementById('paymentModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) document.getElementById('paymentModal').classList.remove('active');
        });

        function showToast(msg) {
            document.getElementById('toastMsg').textContent = msg;
            document.getElementById('toast').classList.add('show');
            setTimeout(() => document.getElementById('toast').classList.remove('show'), 3000);
        }