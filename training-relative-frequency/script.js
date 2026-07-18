




document.addEventListener('DOMContentLoaded', function() {
    // Track training progress
    let currentPage = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';
    if (!currentPage.endsWith('.html')) {
        currentPage = currentPage === 'training-relative-frequency' ? 'index.html' : (currentPage + '.html');
    }
    const progressMap = {
        'index.html': 0,
        'intro.html': 0,
        'step1.html': 30,
        'step2.html': 60,
        'practice.html': 85,
        'summary.html': 100
    };
    const pageProgress = progressMap[currentPage];
    if (pageProgress !== undefined) {
        localStorage.setItem('chemTrainingProgress', pageProgress);
    }
    
    // Update header progress if needed
    const header = document.querySelector('chem-header');
    if (header) {
        const progress = localStorage.getItem('chemTrainingProgress') || '0';
        header.setAttribute('progress', progress);
    }
});
