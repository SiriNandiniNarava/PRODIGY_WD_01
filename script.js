document.addEventListener('DOMContentLoaded', function () {
    // Select all navigation items and content sections
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('current-page-title');

    /**
     * Function to switch between different sections of the app
     */
    function switchSection(sectionId) {
        // 1. Remove 'active' class from all navigation items
        navItems.forEach(function (item) {
            item.classList.remove('active');
        });

        // 2. Hide all content sections
        sections.forEach(function (section) {
            section.classList.remove('active');
        });

        // 3. Show the target section and highlight its nav item
        const activeItem = document.querySelector('[data-section="' + sectionId + '"]');
        const activeSection = document.getElementById(sectionId);

        if (activeItem && activeSection) {
            activeItem.classList.add('active');
            activeSection.classList.add('active');

            // Update the title at the top of the page
            const titleText = activeItem.querySelector('span').textContent;
            pageTitle.textContent = titleText;

            // Update the URL hash (e.g., #dashboard)
            history.pushState(null, null, '#' + sectionId);
        }
    }

    // Add click listeners to all navigation buttons
    navItems.forEach(function (item) {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = item.getAttribute('data-section');

            // Special case: If user clicks 'Logout', call the logout function
            if (sectionId === 'logout') {
                logoutToLogin();
            } else {
                switchSection(sectionId);
            }

            // On mobile devices, scroll back to the top when switching pages
            if (window.innerWidth <= 1024) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    /**
     * Function to handle the main login button click
     */
    window.handleMainLogin = function () {
        // Get user input from fields
        const emailInput = document.getElementById('login-email').value;
        const passwordInput = document.getElementById('login-password').value;
        const errorMessage = document.getElementById('login-error');

        // Check if credentials match (Hardcoded for this demo)
        if (emailInput === 'siri@ist.edu.in' && passwordInput === 'siri') {
            // Hide login screen and show the app
            document.getElementById('login-overlay').style.display = 'none';
            document.querySelector('.app-container').style.display = 'flex';
            errorMessage.style.display = 'none';

            // Refresh icons (Lucide)
            lucide.createIcons();
        } else {
            // Show error message if login fails
            errorMessage.style.display = 'block';
        }
    };

    /**
     * Function to logout the user and show the login screen again
     */
    window.logoutToLogin = function () {
        // Hide the app and show the login screen
        document.getElementById('login-overlay').style.display = 'flex';
        document.querySelector('.app-container').style.display = 'none';

        // Reset the login form fields
        document.getElementById('login-email').value = '';
        document.getElementById('login-password').value = '';
        document.getElementById('login-error').style.display = 'none';

        // Set the default section back to Dashboard for the next login
        switchSection('dashboard');
    };
});

// Handle header shadow effect on scroll
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
    } else {
        header.style.boxShadow = 'var(--shadow-sm)';
    }
});

/**
 * Function to open the course details sub-page
 */
window.openCourseDetails = function (courseName, studentCount, facultyCount, passRate) {
    // Fill in the detail section with course data
    document.getElementById('detail-course-name').textContent = courseName;
    document.getElementById('detail-students').textContent = studentCount;
    document.getElementById('detail-faculty').textContent = facultyCount;
    document.getElementById('detail-pass').textContent = passRate;

    // Switch view to the course details section
    const allSections = document.querySelectorAll('.content-section');
    allSections.forEach(function (section) {
        section.classList.remove('active');
    });

    document.getElementById('course-details').classList.add('active');

    // Update the page header title
    document.getElementById('current-page-title').textContent = courseName + " Details";
    window.scrollTo({ top: 0, behavior: 'smooth' });
};