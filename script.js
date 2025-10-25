// Portfolio JavaScript - Multi-Page Layout

document.addEventListener('DOMContentLoaded', function() {
    // Load sidebar dynamically
    loadSidebar();

    // Suppress unload event warnings (from external scripts like FontAwesome)
    window.addEventListener('beforeunload', function(e) {
        // Don't show browser warnings unless we actually need to
        return undefined;
    });

    // Handle any unload errors from external scripts
    window.addEventListener('error', function(e) {
        if (e.message && e.message.toLowerCase().includes('unload')) {
            e.preventDefault();
            return true;
        }
    });
});

// Function to load sidebar from external file
function loadSidebar() {
    fetch('sidebar.html')
        .then(response => response.text())
        .then(html => {
            const sidebarContainer = document.getElementById('sidebar-container');
            if (sidebarContainer) {
                sidebarContainer.innerHTML = html;
                // Initialize navigation after sidebar is loaded
                setActiveNavigation();
                setupEventHandlers();
            }
        })
        .catch(error => {
            console.error('Error loading sidebar:', error);
            // Fallback: try to use existing sidebar if dynamic loading fails
            const existingSidebar = document.getElementById('sidebar');
            if (existingSidebar) {
                setActiveNavigation();
                setupEventHandlers();
            }
        });
}

// Setup all event handlers after sidebar is loaded
function setupEventHandlers() {
    // Handle external links
    const externalLinks = document.querySelectorAll('.external-link[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // External link tracking could be added here if needed
        });
    });
}

// Set active navigation state based on current page
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Check if this link matches the current page
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === 'index.html' && href === 'index.html') ||
            (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Special handling for logo link on landing page
    const logo = document.querySelector('.logo');
    if (logo && (currentPage === 'index.html' || currentPage === '')) {
        logo.classList.add('active');
    }
}