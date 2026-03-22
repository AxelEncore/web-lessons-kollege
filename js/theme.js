// Получение элементов из html и сохранение их в переменные
const themeButton = document.getElementById("theme-toggle");
const themeLink = document.getElementById("theme-link");

let savedTheme = localStorage.getItem("theme");

// Если в памяти нет сохраненной темы (первый раз на сайте) - то по умолчанию поставить темную
if (savedTheme === null){
    savedTheme = "dark";
}

function applyTheme(theme){
    if(theme === "white"){
        // Что произойдет в случае, если переключаемся на тему светлую
        // Меняем содержимое и параметры элементов html <button> и <link>
        themeLink.setAttribute("href", "css/main-white.css");
        // Изменили аттрибут href у тега link - тем самым поменяли файл css, который подключен к файлу
        themeButton.textContent = "🌙";
    }else{
        themeLink.setAttribute("href", "css/main-dark.css");
        themeButton.textContent = "☀️";
    }
}

// Вызов функции - для того, чтобы применить тему сайта из сохраненной темы выбранной пользователем
applyTheme(savedTheme);

// Тригер при нажатии на кнопку - вызвать функцию изменения темы и сохранить выбор
themeButton.addEventListener("click", function(){
    let currentTheme = localStorage.getItem("theme");

    if(currentTheme === "white"){
        localStorage.setItem("theme", "dark");
        // setItem - установить значение в память браузера ("в какое значение", "что положить")
        applyTheme("dark");
    }else{
        localStorage.setItem("theme", "white");
        applyTheme("white");
    }
}
);











