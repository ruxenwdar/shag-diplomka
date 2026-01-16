
const driversData = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing", number: 1, img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000000/common/f1/2025/redbullracing/maxver01/2025redbullracingmaxver01right.webp", info: "Трехкратный чемпион мира. Доминирующая сила современной Ф1." },
    { id: 2, name: "Lando Norris", team: "McLaren", number: 4, img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000000/common/f1/2025/mclaren/lannor01/2025mclarenlannor01right.webp", info: "Главный конкурент Ферстаппена в сезоне. Быстр и стабилен." },
    { id: 3, name: "Lewis Hamilton", team: "Ferrari", number: 44, img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000000/common/f1/2025/ferrari/lewham01/2025ferrarilewham01right.webp", info: "Легенда спорта. С 2025 года выступает за Ferrari в погоне за 8 титулом." },
    { id: 4, name: "Charles Leclerc", team: "Ferrari", number: 16, img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000000/common/f1/2025/ferrari/chalec01/2025ferrarichalec01right.webp", info: "Принц Монако. Невероятно быстр в квалификациях." },
    { id: 5, name: "George Russell", team: "Mercedes", number: 63, img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000000/common/f1/2025/mercedes/georus01/2025mercedesgeorus01right.webp", info: "Лидер команды Mercedes. Техничный и расчетливый пилот." },
    { id: 6, name: "Fernando Alonso", team: "Aston Martin", number: 14, img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000000/common/f1/2025/astonmartin/feralo01/2025astonmartinferalo01right.webp", info: "Самый опытный пилот на решетке. Возраст ему не помеха." }
];

const teamsData = [
    { name: "Ferrari", car: "SF-24", img: "C:\Users\Looney\Documents\shag diplomka\finaltochno\img\ferrari.jpg" },
    { name: "Red Bull Racing", car: "RB20", img: "C:\Users\Looney\Documents\shag diplomka\finaltochno\img/rbr.jpg" },
    { name: "McLaren", car: "MCL38", img: "C:\Users\Looney\Documents\shag diplomka\finaltochno\img/macl.jpg" },
    { name: "Mercedes", car: "W15", img: "C:\Users\Looney\Documents\shag diplomka\finaltochno\img/merc.jpg" }
];

const driversGrid = document.getElementById('drivers-grid');

if (driversGrid) {
    driversData.forEach(driver => {
        const card = document.createElement('div');
        card.className = 'driver-card';
        card.innerHTML = `
            <span class="driver-number">${driver.number}</span>
            <img src="${driver.img}" alt="${driver.name}">
            <div class="driver-info">
                <h3>${driver.name}</h3>
                <p style="color: #aaa;">${driver.team}</p>
            </div>
        `;
        
        card.addEventListener('click', () => {
            const modal = document.getElementById('modal');
            const content = document.querySelector('.modal-content');
            content.innerHTML = `
                <h2 style="color: #e10600">${driver.name}</h2>
                <h3>${driver.team} #${driver.number}</h3>
                <p style="margin-top: 15px;">${driver.info}</p>
                `
            ;
            modal.style.display = 'flex';
        });

        driversGrid.appendChild(card);
    });

    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('modal').style.display = 'none';
    });
}

const sliderTrack = document.getElementById('teams-track');

if (sliderTrack) {
    teamsData.forEach(team => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.innerHTML = `
            <img src="https://placehold.co/1200x600/1f1f26/FFF?text=${team.name}+Car+Livery" alt="${team.name}">
            <div class="slide-content">
                <h2>${team.name}</h2>
                <p>Chassis: ${team.car}</p>
            </div>
        `;
        sliderTrack.appendChild(slide);
    });
    let currentIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    document.getElementById('next-btn').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    });

    document.getElementById('prev-btn').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    function updateSlider() {
        const offset = -currentIndex * 100;
        sliderTrack.style.transform = `translateX(${offset}%)`;
    }
}