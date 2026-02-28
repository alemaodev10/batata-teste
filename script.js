document.querySelectorAll('.nav-item').forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        const sections = document.querySelectorAll('.category-wrapper');
        
        document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        sections.forEach(section => {
            if (filter === 'all') {
                section.style.display = 'block';
            } else {
                section.style.display = (section.id === filter) ? 'block' : 'none';
            }
        });
    });
});