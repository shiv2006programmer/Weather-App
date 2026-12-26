const cityInput = document.querySelector('.city-input')
const searchBtn = document.querySelector('.search-btn')


const weatherInfoSection = document.querySelector('.weather-info')
const notFoundSection = document.querySelector('.not-found')
const searchCitySection = document.querySelector('.search-city')

const countryTxt = document.querySelector('.country-txt')
const tempTxt = document.querySelector('.temp-txt')
const conditionTxt = document.querySelector('.condition-txt')
const humidityValueTxt = document.querySelector('.humidity-value-txt')
const windValueTxt = document.querySelector(".wind-value-txt")
const weatherSummaryImg = document.querySelector('.weather-summary-img')
const currentDateTxt = document.querySelector('.current-date-txt')

const forecastItemContainer = document.querySelector('.forecast-item-container')



const apiKey = `017254874e7ec4dce120f2dd554d35a2`

searchBtn.addEventListener('click', () => {

    if (cityInput.value.trim() != '') {
        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }
})

cityInput.addEventListener('keydown', (event) => {
    if (event.key == 'Enter' &&
        cityInput.value.trim() != ''
    ) {

        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()

    }

})

async function getFatchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`


    const response = await fetch(apiUrl)


    return response.json()
}

function getweatherIcon(id) {
    if (id <= 232) return 'Storm.png'
    if (id <= 321) return 'Drazzle.png'
    if (id <= 531) return 'Rainy.png'
    if (id <= 622) return 'Snow.png'
    if (id <= 781) return 'Fog.png'
    if (id <= 800) return 'Sunny.png'
    else return 'Cloud.png'
}

function getCurrentDate() {
    const currentDate = new Date()

    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    }

    return currentDate.toLocaleDateString('en-GB', options)



}

// console.log(id)

async function updateWeatherInfo(city) {
    const weatherData = await getFatchData('weather', city)

    if (weatherData.cod != 200) {
        showDisplaySection(notFoundSection)
        return
    }
    // console.log(weatherData);

    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData

    countryTxt.textContent = country
    tempTxt.textContent = Math.round(temp) + ' °C'
    conditionTxt.textContent = main
    humidityValueTxt.textContent = humidity + '%'
    windValueTxt.textContent = speed + 'M/s'

    currentDateTxt.textContent = getCurrentDate()

    console.log(getCurrentDate())




    weatherSummaryImg.src = `Images/${getweatherIcon(id)}`

    await updateForecastsInfo(city)

    showDisplaySection(weatherInfoSection)
}

async function updateForecastsInfo(city) {
    const forecastsData = await getFatchData('forecast', city)

    const timeTaken = '12:00:00'
    const todayDate = new Date().toISOString().split('T')[0]

    console.log(todayDate)
    console.log(forecastsData)

    forecastItemContainer.innerHTML = ''
    forecastsData.list.forEach(forecastWeather => {

        if (
            forecastWeather.dt_txt.includes(timeTaken) &&
            !forecastWeather.dt_txt.includes(todayDate)
        ) {
            // console.log(forecastWeather)
            updateForecastsItems(forecastWeather)
        }
    })

}

function updateForecastsItems(weatherData) {
    console.log(weatherData)

    const {
        dt_txt: date,
        weather: [{ id }],
        main: { temp }
    } = weatherData

    const dateTaken = new Date(date)
    const dateOption = {
        day: '2-digit',
        month: 'short'


    }
    const dateResult = dateTaken.toLocaleDateString('en-US', dateOption)

    const forecastItem = `
                 <div class="forecast-item">
                    <h5 class="forecast-item-date regular-txt">${dateResult}</h5>
                    <img src="Images/${getweatherIcon(id)}" alt="" class="forecast-item-img" width="100px"
                        height="100px">

                    <h5 class="forecast-item-temp">${Math.round(temp)} °C </h5>
                </div>

 `
    forecastItemContainer.insertAdjacentHTML('beforeend', forecastItem)

}

function showDisplaySection(section) {

    weatherInfoSection.style.display = 'none'
    searchCitySection.style.display = 'none'
    notFoundSection.style.display = 'none'

    section.style.display = 'flex'
}