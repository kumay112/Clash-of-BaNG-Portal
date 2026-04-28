//ngeslide gambar gede di home
let index = 0;

const sliderTrack = document.querySelector('.slides');

if (sliderTrack) {
    const totalSlides = document.querySelectorAll('.slides img').length;

    function updateSlide() {
        sliderTrack.style.transform = `translateX(-${index * 100}%)`;
    }

    function nextSlide() {
        index = (index + 1) % totalSlides;
        updateSlide();
    }

    function prevSlide() {
        index = (index - 1 + totalSlides) % totalSlides;
        updateSlide();
    }

    setInterval(nextSlide, 3000);
}

//open modal yg di gallery
function openModal(name, img, type, desc) {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-name").innerHTML = name;
    document.getElementById("modal-img").src = img;
    document.getElementById("modal-type").innerHTML = type;
    document.getElementById("modal-desc").innerText = desc;
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// klik luar modal = close
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

/* =======================
   MOBILE MENU
======================= */
function toggleMenu() {
    document.querySelector("nav ul").classList.toggle("show");
}

const menuToggle = document.getElementById('mobile-menu');
        const navMenu = document.getElementById('nav-menu');

        // Memberikan perintah saat tombol diklik
        menuToggle.addEventListener('click', function() {
            // Menambah atau menghapus class 'show' pada <ul>
            navMenu.classList.toggle('show');
        });
/* =======================
   FORM VALIDATION
======================= */

const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;
    const troop = document.getElementById("troop").value;
    const reason = document.getElementById("reason").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const errorMsg = document.getElementById("errorMsg");

    errorMsg.style.color = "red";

    if (name.length < 3) {
        errorMsg.innerText = "Name must be at least 3 characters.";
        return;
    }
    if (!email.includes("@") || !email.includes(".")) {
        errorMsg.innerText = "Email is not valid.";
        return;
    }
    if (age < 10 || age > 60) {
        errorMsg.innerText = "Age must be between 10 and 60.";
        return;
    }
    if (!gender) {
        errorMsg.innerText = "Please select gender.";
        return;
    }
    if (troop === "") {
        errorMsg.innerText = "Please select your favorite troop.";
        return;
    }
    if (reason.length < 20 || reason.length>300) {
        errorMsg.innerText = "Reason must be at least 20 characters and below 300 characters";
        return;
    }

    errorMsg.style.color = "#000000";
    errorMsg.innerText = "Registration Successful!";

    form.reset();
});
   

