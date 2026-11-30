console.log("clicked test");
const carsDatabase = {
    kia: {
        title: "Kia Soul Models",
        mainImage: "https://hips.hearstapps.com/autoweek/assets/s3fs-public/120219951.jpg",
        models: [
            {
                name: "Kia Soul 1",
                specs: "Automatic • 1.6L • Compact SUV",
                img: "https://arabic.sport360.com/wp-content/uploads/articles4/media-14527.jpg"
            },
            {
                name: "Kia Soul 2",
                specs: "Automatic • Panoramic Roof • Smart Key",
                img: "https://hips.hearstapps.com/autoweek/assets/s3fs-public/120219951.jpg"
            },
            {
                name: "Kia Soul 3",
                specs: "Automatic • Sport Trim • LED Lights",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4J8HlhBiWfWaSTYvyLUVMM3HY9gikpozwSbAHmXt4kw&s=10"
            },
            {
                name: "Kia Soul 4",
                specs: "Automatic • Full Option • Touch Screen",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZU1bIYdh3DeAvfcrQumU6IdX62-QsQsmDeuBVlPpiNg&s=10"
            }
        ]
    },
    bmw: {
        title: "BMW Models",
        mainImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCLcoh0DibLQl5sstNIFvwR5MP51EXkkPqhe36TOplag&s=10",
        models: [
            {
                name: "BMW Model 1",
                specs: "Automatic • TwinPower Turbo • Sedan",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTccuMYjTTDan_cmjK9S42Xcd1UIk1GGX2Sf4TPp3ESZw&s=10"
            },
            {
                name: "BMW Model 2",
                specs: "Automatic • M-Sport Package • Leather",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShkPL43aNg1CUfEA7iJZVdFe0rkhejq2nDWf0vmXPwZQ&s=10"
            },
            {
                name: "BMW Model 3",
                specs: "Automatic • X-Series SUV • AWD",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRabbuMBh6LRVv2fY5QRal593Ek41ba8cD4SELT30zkMw&s=10"
            },
            {
                name: "BMW Model 4",
                specs: "Automatic • Executive Trim • Sunroof",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBku3vZl2djbDhmCUzCuEtnVcNUP3vT6qS4mfOc7jLQ&s=10"
            }
        ]
    },
    mercedes: {
        title: "Mercedes Models",
        mainImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPI7S1XDhRlyo5oqkhy4RxtzUCqRosTLHOYhxicP8TRg&s=10",
        models: [
            {
                name: "Mercedes Model 1",
                specs: "Automatic • Avantgarde • Luxury Sedan",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWobwkBmnlSwqgY3I2zzIhPDPWiOkkuqUlGjsiTv6X7w&s=10"
            },
            {
                name: "Mercedes Model 2",
                specs: "Automatic • AMG Line • Ambient Light",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHcoQ601R8DR5v39-xmJDTZ3r5ftT7H5n3T357Zgh6cw&s=10"
            },
            {
                name: "Mercedes Model 3",
                specs: "Automatic • GLC SUV • 4MATIC",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOdV12n1dHkAXwPM6qskYnHqLyg2-7ABty2Inm9AC7bg&s=10"
            },
            {
                name: "Mercedes Model 4",
                specs: "Automatic • Coupe Design • Full Option",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ18JhGWrd4DiFGgopndQ5eSpla2ra2aBAeJFN0IeQrIw&s=10"
            }
        ]
    }
};

function showCar(brand, clickedBtn = null) {
    const brandData = carsDatabase[brand];
    if (!brandData) return;

    const mainImg = document.getElementById("car-img");
    mainImg.src = brandData.mainImage;

    const heading = document.getElementById("brand-heading");
    heading.textContent = brandData.title;

    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    if (clickedBtn) {
        clickedBtn.classList.add("active");
    } else {
        const targetBtn = Array.from(document.querySelectorAll(".tab-btn"))
            .find(b => b.getAttribute("onclick").includes(`'${brand}'`));
        if (targetBtn) targetBtn.classList.add("active");
    }

    const grid = document.getElementById("cars-grid");
    grid.innerHTML = brandData.models.map(car => `
        <div class="car-card">
            <img src="${car.img}" alt="${car.name}">
            <div class="car-info">
                <h3>${car.name}</h3>
                <p>${car.specs}</p>
                <button class="card-btn" onclick="bookThisCar('${car.name}')">Select & Book</button>
            </div>
        </div>
    `).join("");
}

function bookThisCar(carName) {
    const carInput = document.getElementById("selected-car-input");
    carInput.value = carName;
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("booking-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const userName = document.getElementById("user-name").value;
    const carName = document.getElementById("selected-car-input").value || "a car";
    document.getElementById("form-msg").textContent = `Thank you ${userName}! Your request for ${carName} has been received.`;
    this.reset();
});

window.addEventListener("DOMContentLoaded", () => {
    showCar("kia");
});