// Dashboard JavaScript
class Dashboard {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'overview';
        this.init();
    }

    init() {
        this.loadUserData();
        this.setupEventListeners();
        this.loadDashboardData();
        this.checkWelcomeMessage();
        this.showSection('overview');
    }

    checkWelcomeMessage() {
        // Check if user just logged in (you could use localStorage or sessionStorage)
        const justLoggedIn = localStorage.getItem('justLoggedIn');
        if (justLoggedIn) {
            // Remove the flag
            localStorage.removeItem('justLoggedIn');
            
            // Show welcome message
            setTimeout(() => {
                this.showModal('success-modal');
                document.getElementById('success-title').textContent = 'Welcome Back!';
                document.getElementById('success-message').textContent = `Great to see you again, ${this.currentUser.name}! You now have full access to your member dashboard.`;
            }, 1000);
        }
    }

    loadUserData() {
        // In a real application, this would fetch from an API
        this.currentUser = {
            id: 1,
            name: 'Ahmed Rahman',
            email: 'ahmed.rahman@example.com',
            phone: '+1 (555) 123-4567',
            bio: 'Seeking Islamic guidance and knowledge to strengthen my faith and family values.',
            company: 'Community Member',
            jobTitle: 'Seeking Knowledge',
            plan: 'premium',
            joinDate: new Date('2025-01-01'),
            profilePicture: null, // Initialize profile picture
            notifications: {
                email: true,
                sms: false,
                profileVisibility: true
            }
        };
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.currentTarget.dataset.section;
                this.showSection(section);
            });
        });

        // Session filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterSessions(e.target.dataset.filter);
            });
        });

        // Form submissions
        this.setupFormListeners();

        // Modal handling
        this.setupModalListeners();
    }

    setupFormListeners() {
        // Profile form
        const saveProfileBtn = document.querySelector('#profile .btn-primary');
        if (saveProfileBtn) {
            saveProfileBtn.addEventListener('click', () => this.saveProfile());
        }

        // Settings toggles
        document.querySelectorAll('.toggle-switch input').forEach(toggle => {
            toggle.addEventListener('change', (e) => {
                const setting = e.target.id;
                this.updateSetting(setting, e.target.checked);
            });
        });
    }

    setupModalListeners() {
        // Close modals when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.show').forEach(modal => {
                    this.closeModal(modal.id);
                });
            }
        });
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Show selected section
        const section = document.getElementById(sectionName);
        if (section) {
            section.classList.add('active');
        }

        // Add active class to selected nav link
        const navLink = document.querySelector(`[data-section="${sectionName}"]`);
        if (navLink) {
            navLink.classList.add('active');
        }

        this.currentSection = sectionName;

        // Load section-specific data
        switch (sectionName) {
            case 'overview':
                this.loadOverview();
                break;
            case 'sessions':
                this.loadSessions();
                break;
            case 'billing':
                this.loadBilling();
                break;
            case 'profile':
                this.loadProfile();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    }

    loadDashboardData() {
        console.log('Loading dashboard data...');
        // Update user info in navigation
        document.getElementById('user-name').textContent = this.currentUser.name;
        document.getElementById('user-display-name').textContent = this.currentUser.name.split(' ')[0];
        document.getElementById('user-plan').textContent = this.getPlanDisplayName(this.currentUser.plan) + ' Member';
        
        // Load dashboard content
        console.log('Calling loadStats...');
        this.loadStats();
        console.log('Calling loadCurrentPlan...');
        this.loadCurrentPlan();
        console.log('Calling loadRecentActivity...');
        this.loadRecentActivity();
        console.log('Calling loadUpcomingSessions...');
        this.loadUpcomingSessions();
        console.log('Dashboard data loading complete');
    }

    loadOverview() {
        this.loadStats();
        this.loadCurrentPlan();
        this.loadRecentActivity();
        this.loadUpcomingSessions();
    }

    loadStats() {
        // In a real app, these would be fetched from API
        const stats = {
            sessionsAttended: 12,
            upcomingSessions: 3,
            certifications: 2,
            membershipDays: Math.floor((new Date() - this.currentUser.joinDate) / (1000 * 60 * 60 * 24))
        };

        document.getElementById('sessions-attended').textContent = stats.sessionsAttended;
        document.getElementById('upcoming-sessions').textContent = stats.upcomingSessions;
        document.getElementById('certifications').textContent = stats.certifications;
        document.getElementById('membership-days').textContent = stats.membershipDays;
    }

    loadCurrentPlan() {
        const planData = this.getPlanData(this.currentUser.plan);
        document.getElementById('current-plan-name').textContent = planData.name;
        document.getElementById('plan-price').textContent = planData.price;
        document.getElementById('next-billing').textContent = this.getNextBillingDate();
    }

    loadRecentActivity() {
        console.log('Loading recent activity...');
        const activities = [
            {
                type: 'session',
                icon: 'fas fa-calendar',
                title: 'Attended "Understanding Quranic Recitation"',
                description: 'Completed 2-hour workshop with Sheikh Omar Khalid',
                time: '2 days ago'
            },
            {
                type: 'payment',
                icon: 'fas fa-credit-card',
                title: 'Payment processed',
                description: '$79 charged for Premium membership',
                time: '1 week ago'
            },
            {
                type: 'plan',
                icon: 'fas fa-star',
                title: 'Upgraded to Premium membership',
                description: 'Gained access to exclusive Islamic workshops',
                time: '1 month ago'
            },
            {
                type: 'session',
                icon: 'fas fa-book',
                title: 'Completed "Building Strong Muslim Families"',
                description: 'Attended 3-part webinar series with Ustadha Fatima Ibrahim',
                time: '3 weeks ago'
            },
            {
                type: 'achievement',
                icon: 'fas fa-trophy',
                title: 'Earned Islamic Parenting Certificate',
                description: 'Completed advanced course requirements',
                time: '1 month ago'
            }
        ];

        const container = document.getElementById('recent-activity-list');
        if (!container) {
            console.error('Recent activity container not found');
            return;
        }
        console.log('Rendering recent activity to container:', container);
        container.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.type}">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                </div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `).join('');
    }

    loadUpcomingSessions() {
        console.log('Loading upcoming sessions...');
        const sessions = this.getMockSessions().filter(s => s.status === 'upcoming').slice(0, 3);
        console.log('Found upcoming sessions:', sessions);

        const container = document.getElementById('upcoming-sessions-list');
        if (!container) {
            console.error('Upcoming sessions container not found');
            return;
        }
        console.log('Rendering upcoming sessions to container:', container);
        container.innerHTML = sessions.map(session => `
            <div class="session-card" onclick="dashboard.showSessionDetails(${session.id})">
                <div class="session-header">
                    <div class="session-title">${session.title}</div>
                    <div class="session-instructor">with ${session.instructor}</div>
                </div>
                <div class="session-body">
                    <div class="session-date">
                        <i class="fas fa-calendar"></i>
                        ${session.date}
                    </div>
                    <div class="session-description">${session.description}</div>
                    <div class="session-actions">
                        <button class="btn btn-primary">Join Session</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    loadSessions() {
        const sessions = this.getMockSessions();
        this.renderSessionsList(sessions);
    }

    renderSessionsList(sessions) {
        const container = document.getElementById('sessions-container');
        
        if (sessions.length === 0) {
            container.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--neutral-600);">No sessions found</div>';
            return;
        }

        container.innerHTML = sessions.map(session => `
            <div class="session-row">
                <div class="session-info">
                    <h3>${session.title}</h3>
                    <p>${session.description}</p>
                    <p style="font-size: 12px; color: var(--neutral-500);">with ${session.instructor}</p>
                </div>
                <div class="session-date" style="color: var(--neutral-600);">
                    <i class="fas fa-calendar"></i>
                    ${session.date}
                </div>
                <div class="session-status ${session.status}">
                    ${session.status}
                </div>
                <div class="session-actions-row">
                    ${session.status === 'upcoming' ? 
                        '<button class="btn btn-primary" onclick="dashboard.joinSession(' + session.id + ')">Join</button>' :
                        '<button class="btn btn-secondary" onclick="dashboard.viewSession(' + session.id + ')">View</button>'
                    }
                </div>
            </div>
        `).join('');
    }

    filterSessions(filter) {
        let sessions = this.getMockSessions();
        
        if (filter !== 'all') {
            sessions = sessions.filter(session => session.status === filter);
        }
        
        this.renderSessionsList(sessions);
    }

    loadBilling() {
        this.loadPaymentMethods();
        this.loadTransactionHistory();
    }

    loadPaymentMethods() {
        const paymentMethods = [
            {
                type: 'Visa',
                last4: '4242',
                expiry: '12/25',
                isDefault: true
            },
            {
                type: 'Mastercard',
                last4: '8888',
                expiry: '06/26',
                isDefault: false
            }
        ];

        const container = document.getElementById('payment-cards');
        container.innerHTML = paymentMethods.map((method, index) => `
            <div class="payment-card ${method.isDefault ? 'default' : ''}">
                <div class="payment-card-header">
                    <div class="payment-icon">${method.type.substring(0, 4)}</div>
                    <div class="payment-info">
                        <h4>${method.type} ending in ${method.last4}</h4>
                        <p>Expires ${method.expiry} ${method.isDefault ? '(Default)' : ''}</p>
                    </div>
                </div>
                <div class="payment-actions">
                    ${!method.isDefault ? '<button class="btn btn-secondary" onclick="dashboard.setDefaultCard(' + index + ')">Set Default</button>' : ''}
                    <button class="btn btn-secondary" onclick="dashboard.editCard(' + index + ')">Edit</button>
                    <button class="btn btn-danger" onclick="dashboard.deleteCard(' + index + ')">Remove</button>
                </div>
            </div>
        `).join('');
    }

    loadTransactionHistory() {
        const transactions = [
            {
                date: '2025-02-15',
                description: 'Premium Membership - Monthly Access',
                amount: '$79.00',
                status: 'completed',
                invoice: '#INV-001'
            },
            {
                date: '2025-01-15',
                description: 'Premium Membership - Monthly Access',
                amount: '$79.00',
                status: 'completed',
                invoice: '#INV-002'
            },
            {
                date: '2024-12-15',
                description: 'Basic Membership - Monthly Access',
                amount: '$29.00',
                status: 'completed',
                invoice: '#INV-003'
            },
            {
                date: '2024-11-15',
                description: 'Islamic Parenting Workshop - Early Bird',
                amount: '$25.00',
                status: 'completed',
                invoice: '#INV-004'
            },
            {
                date: '2024-10-20',
                description: 'Quranic Studies Course - Materials Fee',
                amount: '$15.00',
                status: 'completed',
                invoice: '#INV-005'
            }
        ];

        const tbody = document.getElementById('transaction-history-body');
        tbody.innerHTML = transactions.map(transaction => `
            <tr>
                <td>${transaction.date}</td>
                <td>${transaction.description}</td>
                <td>${transaction.amount}</td>
                <td><span class="status-badge ${transaction.status}">${transaction.status}</span></td>
                <td><a href="#" class="invoice-link" onclick="dashboard.downloadInvoice('${transaction.invoice}')">${transaction.invoice}</a></td>
            </tr>
        `).join('');
    }

    loadProfile() {
        document.getElementById('profile-name').value = this.currentUser.name;
        document.getElementById('profile-email').value = this.currentUser.email;
        document.getElementById('profile-phone').value = this.currentUser.phone;
        document.getElementById('profile-bio').value = this.currentUser.bio;
        document.getElementById('profile-company').value = this.currentUser.company;
        document.getElementById('profile-job-title').value = this.currentUser.jobTitle;
        
        // Load profile picture if exists
        this.loadProfilePicture();
    }

    loadProfilePicture() {
        const placeholder = document.getElementById('profile-picture-placeholder');
        const preview = document.getElementById('profile-picture-preview');
        const removeBtn = document.getElementById('remove-picture-btn');
        
        // Check if user has a profile picture stored
        if (this.currentUser.profilePicture) {
            preview.src = this.currentUser.profilePicture;
            preview.style.display = 'block';
            placeholder.style.display = 'none';
            removeBtn.style.display = 'inline-flex';
        } else {
            // Default placeholder
            preview.style.display = 'none';
            placeholder.style.display = 'flex';
            removeBtn.style.display = 'none';
        }
        
        // Update navigation avatar if available
        this.updateNavigationAvatar();
    }

    updateNavigationAvatar() {
        const navAvatar = document.querySelector('.user-avatar');
        if (!navAvatar) return;
        
        if (this.currentUser.profilePicture) {
            // Remove existing icon and add image
            const existingImg = navAvatar.querySelector('img');
            if (existingImg) {
                existingImg.remove();
            }
            
            const icon = navAvatar.querySelector('i');
            if (icon) {
                icon.remove();
            }
            
            const img = document.createElement('img');
            img.src = this.currentUser.profilePicture;
            img.alt = 'Profile';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            navAvatar.appendChild(img);
        } else {
            // Ensure icon is displayed
            const existingImg = navAvatar.querySelector('img');
            if (existingImg) {
                existingImg.remove();
            }
            
            const existingIcon = navAvatar.querySelector('i');
            if (!existingIcon) {
                const icon = document.createElement('i');
                icon.className = 'fas fa-user';
                navAvatar.appendChild(icon);
            }
        }
    }

    loadSettings() {
        document.getElementById('email-notifications').checked = this.currentUser.notifications.email;
        document.getElementById('sms-notifications').checked = this.currentUser.notifications.sms;
        document.getElementById('profile-visibility').checked = this.currentUser.notifications.profileVisibility;
    }

    // Mock data and utility methods
    getMockSessions() {
        return [
            {
                id: 1,
                title: 'Islamic Parenting in the Digital Age',
                instructor: 'Dr. Sarah Ahmed',
                date: '2025-03-15',
                time: '2:00 PM EST',
                description: 'Navigate modern parenting challenges while raising children with strong Islamic values',
                status: 'upcoming'
            },
            {
                id: 2,
                title: 'Workplace Ethics and Islamic Principles',
                instructor: 'Imam Muhammad Hassan',
                date: '2025-03-20',
                time: '1:00 PM EST',
                description: 'Applying Islamic ethics in professional settings and maintaining faith at work',
                status: 'upcoming'
            },
            {
                id: 3,
                title: 'Building Strong Muslim Families',
                instructor: 'Ustadha Fatima Ibrahim',
                date: '2025-03-25',
                time: '3:00 PM EST',
                description: 'Strengthen family bonds through Islamic teachings and practical guidance',
                status: 'upcoming'
            },
            {
                id: 4,
                title: 'Understanding Quranic Recitation',
                instructor: 'Sheikh Omar Khalid',
                date: '2025-02-10',
                time: '2:00 PM EST',
                description: 'Learn proper tajweed and enhance your connection with the Quran',
                status: 'completed'
            },
            {
                id: 5,
                title: 'Prophet Muhammad (PBUH) - The Perfect Role Model',
                instructor: 'Dr. Amina Mohammed',
                date: '2025-01-15',
                time: '1:00 PM EST',
                description: 'Study the characteristics and teachings of our beloved Prophet',
                status: 'completed'
            },
            {
                id: 6,
                title: 'Islamic Finance and Halal Investing',
                instructor: 'Dr. Yusuf Ali',
                date: '2024-12-20',
                time: '2:00 PM EST',
                description: 'Learn about Islamic banking, riba, and building wealth according to Shariah',
                status: 'completed'
            },
            {
                id: 7,
                title: 'Youth Guidance and Identity',
                instructor: 'Dr. Aisha Rahman',
                date: '2024-12-15',
                time: '4:00 PM EST',
                description: 'Helping Muslim youth navigate identity challenges while staying true to their faith',
                status: 'missed'
            },
            {
                id: 8,
                title: 'Five Pillars of Islam - Living the Faith',
                instructor: 'Imam Ibrahim Abdullah',
                date: '2024-11-20',
                time: '1:00 PM EST',
                description: 'Deep dive into the foundational principles of Islam and their practical application',
                status: 'completed'
            }
        ];
    }

    getPlanData(plan) {
        const plans = {
            basic: { name: 'Basic', price: 29 },
            premium: { name: 'Premium', price: 79 },
            elite: { name: 'Elite', price: 149 }
        };
        return plans[plan];
    }

    getPlanDisplayName(plan) {
        const names = {
            basic: 'Basic',
            premium: 'Premium',
            elite: 'Elite'
        };
        return names[plan];
    }

    getNextBillingDate() {
        const nextDate = new Date();
        nextDate.setMonth(nextDate.getMonth() + 1);
        return nextDate.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    // Action methods
    showSessionDetails(sessionId) {
        const session = this.getMockSessions().find(s => s.id === sessionId);
        if (!session) return;

        document.getElementById('modal-session-title').textContent = session.title;
        document.getElementById('session-modal-body').innerHTML = `
            <div style="margin-bottom: 20px;">
                <strong>Instructor:</strong> ${session.instructor}
            </div>
            <div style="margin-bottom: 20px;">
                <strong>Date & Time:</strong> ${session.date} at ${session.time}
            </div>
            <div style="margin-bottom: 20px;">
                <strong>Description:</strong> ${session.description}
            </div>
            <div style="margin-bottom: 20px;">
                <strong>Status:</strong> <span class="status-badge ${session.status}">${session.status}</span>
            </div>
        `;

        const actionBtn = document.getElementById('modal-session-action');
        if (session.status === 'upcoming') {
            actionBtn.textContent = 'Join Session';
            actionBtn.onclick = () => this.joinSession(sessionId);
        } else {
            actionBtn.textContent = 'View Recording';
            actionBtn.onclick = () => this.viewSession(sessionId);
        }

        this.showModal('session-modal');
    }

    joinSession(sessionId) {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Joining Workshop!';
        document.getElementById('success-message').textContent = 'You are now entering the Islamic education session. Barakallahu feeki for your commitment to learning.';
        
        // In a real app, this would redirect to the session platform
        setTimeout(() => {
            window.open('https://meet.google.com/new', '_blank');
        }, 2000);
    }

    viewSession(sessionId) {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Opening Workshop';
        document.getElementById('success-message').textContent = 'Opening session recording. May Allah accept your efforts in seeking knowledge.';
        
        setTimeout(() => {
            window.open('https://example.com/session-recording', '_blank');
        }, 1000);
    }

    saveProfile() {
        const formData = {
            name: document.getElementById('profile-name').value,
            email: document.getElementById('profile-email').value,
            phone: document.getElementById('profile-phone').value,
            bio: document.getElementById('profile-bio').value,
            company: document.getElementById('profile-company').value,
            jobTitle: document.getElementById('profile-job-title').value
        };

        this.currentUser = { ...this.currentUser, ...formData };

        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Profile Updated!';
        document.getElementById('success-message').textContent = 'Your profile has been updated successfully. May Allah bless your journey of seeking knowledge.';
        
        // Update navigation display name if changed
        this.updateNavigationUserInfo();
    }

    updateNavigationUserInfo() {
        const userNameEl = document.getElementById('user-name');
        const userDisplayNameEl = document.getElementById('user-display-name');
        
        if (userNameEl) {
            userNameEl.textContent = this.currentUser.name;
        }
        if (userDisplayNameEl) {
            userDisplayNameEl.textContent = this.currentUser.name.split(' ')[0];
        }
    }

    resetProfile() {
        this.loadProfile();
    }

    updateSetting(setting, value) {
        if (setting in this.currentUser.notifications) {
            this.currentUser.notifications[setting] = value;
        }
        
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Settings Updated!';
        document.getElementById('success-message').textContent = 'Your notification preferences have been saved successfully.';
    }

    changePlan() {
        this.showModal('plan-modal');
    }

    cancelPlan() {
        this.showConfirmModal(
            'Cancel Subscription',
            'Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your current billing period.',
            () => {
                this.showModal('success-modal');
                document.getElementById('success-title').textContent = 'Subscription Cancelled';
                document.getElementById('success-message').textContent = 'Your subscription has been cancelled. You will retain access until the end of your current billing period.';
            }
        );
    }

    addPaymentMethod() {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Add Payment Method';
        document.getElementById('success-message').textContent = 'Redirecting to secure payment form...';
        
        // In a real app, this would redirect to a payment form
        setTimeout(() => {
            window.location.href = 'payment.html';
        }, 2000);
    }

    setDefaultCard(cardIndex) {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Default Card Updated';
        document.getElementById('success-message').textContent = 'Your default payment method has been updated.';
        
        // Reload payment methods
        this.loadPaymentMethods();
    }

    editCard(cardIndex) {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Edit Card';
        document.getElementById('success-message').textContent = 'Redirecting to card editing form...';
    }

    deleteCard(cardIndex) {
        this.showConfirmModal(
            'Remove Payment Method',
            'Are you sure you want to remove this payment method?',
            () => {
                this.showModal('success-modal');
                document.getElementById('success-title').textContent = 'Card Removed';
                document.getElementById('success-message').textContent = 'The payment method has been removed successfully.';
                this.loadPaymentMethods();
            }
        );
    }

    downloadInvoice(invoiceId) {
        // In a real app, this would trigger an invoice download
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Invoice Download';
        document.getElementById('success-message').textContent = `Downloading invoice ${invoiceId}...`;
    }

    changePassword() {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Change Password';
        document.getElementById('success-message').textContent = 'Redirecting to password change form...';
    }

    enableTwoFactor() {
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Two-Factor Authentication';
        document.getElementById('success-message').textContent = 'Setting up two-factor authentication...';
    }

    deleteAccount() {
        this.showConfirmModal(
            'Delete Account',
            'Are you absolutely sure? This action cannot be undone and you will lose all your data.',
            () => {
                this.showModal('success-modal');
                document.getElementById('success-title').textContent = 'Account Deletion Requested';
                document.getElementById('success-message').textContent = 'Your account deletion request has been submitted. You will receive an email with confirmation steps.';
            }
        );
    }

    // Modal management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
        }
    }

    showConfirmModal(title, message, onConfirm) {
        document.getElementById('confirm-title').textContent = title;
        document.getElementById('confirm-message').textContent = message;
        
        const confirmBtn = document.getElementById('confirm-action');
        confirmBtn.onclick = onConfirm;
        
        this.showModal('confirm-modal');
    }

    // Profile Picture Functions
    handleProfilePictureUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            this.showModal('success-modal');
            document.getElementById('success-title').textContent = 'Invalid File';
            document.getElementById('success-message').textContent = 'Please select a valid image file.';
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            this.showModal('success-modal');
            document.getElementById('success-title').textContent = 'File Too Large';
            document.getElementById('success-message').textContent = 'Please select an image smaller than 5MB.';
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const imageData = e.target.result;
            this.currentUser.profilePicture = imageData;
            this.loadProfilePicture();
            
            this.showModal('success-modal');
            document.getElementById('success-title').textContent = 'Photo Updated!';
            document.getElementById('success-message').textContent = 'Your profile picture has been updated successfully.';
        };
        
        reader.readAsDataURL(file);
    }

    removeProfilePicture() {
        this.currentUser.profilePicture = null;
        this.loadProfilePicture();
        
        // Clear the file input
        document.getElementById('profile-picture').value = '';
        
        this.showModal('success-modal');
        document.getElementById('success-title').textContent = 'Photo Removed';
        document.getElementById('success-message').textContent = 'Your profile picture has been removed.';
    }
}

// Global functions for HTML onclick handlers
function logout() {
    dashboard.showConfirmModal(
        'Logout',
        'Are you sure you want to logout?',
        () => {
            // In a real app, this would clear the session and redirect
            window.location.href = 'index.html';
        }
    );
}

function changePlan() {
    dashboard.changePlan();
}

function cancelPlan() {
    dashboard.cancelPlan();
}

function addPaymentMethod() {
    dashboard.addPaymentMethod();
}

function setDefaultCard(index) {
    dashboard.setDefaultCard(index);
}

function editCard(index) {
    dashboard.editCard(index);
}

function deleteCard(index) {
    dashboard.deleteCard(index);
}

function downloadInvoice(invoiceId) {
    dashboard.downloadInvoice(invoiceId);
}

function saveProfile() {
    dashboard.saveProfile();
}

function resetProfile() {
    dashboard.resetProfile();
}

function changePassword() {
    dashboard.changePassword();
}

function enableTwoFactor() {
    dashboard.enableTwoFactor();
}

function deleteAccount() {
    dashboard.deleteAccount();
}

function closeModal(modalId) {
    dashboard.closeModal(modalId);
}

function showSection(section) {
    dashboard.showSection(section);
}

// Profile Picture Global Functions
function handleProfilePictureUpload(event) {
    dashboard.handleProfilePictureUpload(event);
}

function removeProfilePicture() {
    dashboard.removeProfilePicture();
}

// Initialize dashboard
const dashboard = new Dashboard();