document.addEventListener('DOMContentLoaded', function() {
    let readChapters = JSON.parse(localStorage.getItem('readChapters')) || [];
    
    updateProgressBar(readChapters);
    
    const checkboxes = document.querySelectorAll('.chapter-checkbox');
    checkboxes.forEach((checkbox) => {
        const chapterId = checkbox.dataset.chapter;
        if (readChapters.includes(chapterId)) {
            checkbox.checked = true;
        }
        
        checkbox.addEventListener('change', function(event) {
            const currentCheckbox = event.target;
            const chapterId = currentCheckbox.dataset.chapter;
            
            if (currentCheckbox.checked) {
                if (!readChapters.includes(chapterId)) {
                    readChapters.push(chapterId);
                }
            } else {
                readChapters = readChapters.filter(id => id !== chapterId);
            }
            
            localStorage.setItem('readChapters', JSON.stringify(readChapters));
            updateProgressBar(readChapters);
        
            const progressFill = document.getElementById('progressFill');
            progressFill.style.transform = 'scale(1.05)';
            setTimeout(() => {
                progressFill.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    function updateProgressBar(readChapters) {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (progressFill && progressText) {
            const totalChapters = 5;
            const uniqueChapters = [...new Set(readChapters)];
            const progress = (uniqueChapters.length / totalChapters) * 100;
            
            progressFill.style.width = progress + '%';
            
            const percentage = Math.round(progress);
            progressText.innerHTML = `<i class="fas fa-book-open" style="margin-right: 5px;"></i>${uniqueChapters.length}/${totalChapters} глав (${percentage}%)`;
        }
    }
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(event) {
            const query = event.target.value.toLowerCase();
            
            if (query.length > 2) {
                console.log('Поиск: ' + query);
            }
        });
    }
    
    const content = document.querySelector('.content');
    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            content.style.transition = 'all 0.6s ease';
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
        }, 100);
    }
});