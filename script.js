  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  // Booking form submission
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');

  bookingForm.addEventListener('submit', function(e){
    e.preventDefault();
    if(!bookingForm.checkValidity()){
      bookingForm.reportValidity();
      return;
    }
    // In production, send form data to your booking backend/API here.
    bookingForm.classList.add('hidden');
    bookingSuccess.classList.add('visible');
  });
