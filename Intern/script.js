// Function to handle Add Expense button click
function addExpense() {
    // For now, show an alert. You can replace this with a modal or form
    alert('Add Expense functionality will be implemented here!');
}

// Function to handle card clicks
function handleCardClick(cardType) {
    switch(cardType) {
        case 'total':
            alert('Total Expenses: $1994.25');
            break;
        case 'share':
            alert('Your Share: $522.88');
            break;
        case 'owe':
            alert('You Owe: $52.25');
            break;
        case 'owed':
            alert('Owed to You: $82.50');
            break;
    }
}

// Function to handle filter button clicks
function handleFilterClick(filterType) {
    // Remove active class from all filter buttons
    const allChips = document.querySelectorAll('.chip');
    allChips.forEach(chip => chip.classList.remove('active'));

    // Add active class to clicked button
    event.target.classList.add('active');

    // Filter logic (for now, just show which filter was selected)
    alert(`Filtering by: ${filterType}`);
}

// Add event listeners when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Make Add Expense button clickable
    const addBtn = document.querySelector('.add-btn');
    if (addBtn) {
        addBtn.addEventListener('click', addExpense);
    }

    // Make summary cards clickable
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.cursor = 'pointer'; // Make cursor pointer on hover
        card.addEventListener('click', function() {
            const cardClass = this.classList[1]; // Get the color class (blue, purple, etc.)
            let cardType;
            switch(cardClass) {
                case 'blue': cardType = 'total'; break;
                case 'purple': cardType = 'share'; break;
                case 'red': cardType = 'owe'; break;
                case 'green': cardType = 'owed'; break;
            }
            handleCardClick(cardType);
        });
    });

    // Make filter buttons clickable
    const filterChips = document.querySelectorAll('.chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const filterType = this.textContent;
            handleFilterClick(filterType);
        });
    });
});