const form = document.querySelector('#submissionForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    var fullName = document.getElementById('fullName').value;
    var email = document.getElementById('email').value;
   
    var token = "8547925003:AAEtjF8GxHDlVXrYsiRn5D3ruR46z8JUGyw";
    var chatId = -1003660173795;

    var text = `New Order:\nName: ${fullName}\nEmail: ${email}`;
    
    var url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(text)}`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            alert('Form submitted!');
        });
});
