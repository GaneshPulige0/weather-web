async function fetchData(){

    async function fetchAqiData(lat,lon){
        let fetchAqiData = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=872c869fb33778a19e98ce3a7bfcb70d`)
        let fetchAqiresponse = await fetchAqiData.json()
        let list = fetchAqiresponse.list[0].components
        
        $('#co')[0].innerText = "Co"
        $('#coValue')[0].innerText = fetchAqiresponse.list[0].components.co

        $('#no')[0].innerText = "No"
        $('#noValue')[0].innerText = fetchAqiresponse.list[0].components.no

        $('#no2')[0].innerText = "No2"
        $('#noValue')[0].innerText = fetchAqiresponse.list[0].components.no2
    
        $('#o3')[0].innerText = "O2"
        $('#o3Value')[0].innerText = fetchAqiresponse.list[0].components.o3
    }


    function formatDateTime(dt) {
        const date = new Date(dt * 1000);

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        let hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;

        const formattedDate = `${day}/${month}/${year}`;
        const formattedTime = `${String(hours).padStart(2, '0')}:${minutes}:${seconds}${ampm}`;

        return { date: formattedDate, time: formattedTime };
    }



    let usercityName = document.getElementsByClassName("inputfield")[0].value;
    let requestData = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${usercityName}&appid=872c869fb33778a19e98ce3a7bfcb70d&units=metric`)
    let formatedData = await requestData.json()
    let responseCityName = formatedData.name
    let responseTemp = formatedData.main.temp
    let skyDescription = formatedData.weather[0].description
    $('#cityName')[0].innerText = responseCityName
    $('#cityTemp')[0].innerText = responseTemp
    $('#skyDesc')[0].innerText = skyDescription
    let { date, time } = formatDateTime(formatedData.dt);
    $('#Date')[0].innerText = date
    $('#Time')[0].innerText = time

    const sunrise = formatDateTime(formatedData.sys.sunrise);
    const sunset = formatDateTime(formatedData.sys.sunset); 
    $('#sunriseTime')[0].innerText = sunrise.time
    $('#sunsetTime')[0].innerText = sunset.time

    let lon = formatedData.coord.lon
    let lat = formatedData.coord.lat
    fetchAqiData(lat,lon)
}