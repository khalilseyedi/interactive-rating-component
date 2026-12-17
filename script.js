const submitBtn = document.getElementById('submitBtn')
const ratingButtons = document.querySelectorAll('.rates span');
const message = document.getElementById('message')
const rate = document.getElementById('rate')

let selectedRating = null;

//spans
ratingButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        selectedRating = e.target.textContent;
        ratingButtons.forEach(rateBtn => {
            rateBtn.classList.remove('!bg-white');
            rateBtn.classList.remove('text-gray-950');
        })
        button.classList.add('!bg-white');
        button.classList.add('text-gray-950');
    })
})
// submit button
submitBtn.addEventListener('click', () => {
    if (selectedRating === null) {
        return;
    }
    message.classList.remove('hidden')
    message.classList.add('block');
    rate.classList.add('hidden')
    const textRate = document.getElementById('textRate')
    textRate.textContent = `
    You selected ${selectedRating} out of ${ratingButtons.length}`;
})

