
function getCurrentDate() {
    const currentDate = new Date();
    const weekday = currentDate.toLocaleDateString('sv-SE', { weekday: 'long' });
    const shortDate = currentDate.toLocaleDateString('sv-SE');
    return `Date: ${weekday} ${shortDate}`;

}

console.log(getCurrentDate());

