const button = document.querySelector('#submit');

button.addEventListener ('click', calculateAmount);

function calculateAmount(e) {
   e.preventDefault();
    const accommodation = parseFloat(document.querySelector ('#accommodation').value) || 0;
    const transport = parseFloat(document.querySelector ('#transport').value) || 0;
    const food = parseFloat(document.querySelector ('#food').value) || 0;
    const excursions = parseFloat(document.querySelector('#excursions').value) || 0;
    const souvenirs = parseFloat(document.querySelector('#souvenirs').value) || 0;
    const people = document.querySelector ('#people').value;

   

if(accommodation ==='' || transport === '' || food === '' || excursions === '' || souvenirs === '' || people === '' || people <1) {
    Swal.fire({
        title: "Error! Please enter your information",
        showClass: {
          popup: `
            animate__animated
            animate__fadeInUp
            animate__faster
          `
        },
        hideClass: {
          popup: `
            animate__animated
            animate__fadeOutDown
            animate__faster
          `
        }
      });

    }
let totalSum = accommodation + transport + food + excursions + souvenirs;

let amountPerPerson = totalSum / people; 

document.querySelector ('#TotalBill').textContent = totalSum.toFixed(2); 
document.querySelector ('#dividedBill').textContent = amountPerPerson.toFixed(2);

}