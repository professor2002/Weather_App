// DOM Elements
const temperatureField = document.querySelector(".temp p");
const locationField = document.querySelector(".time_location p");
const dateandTimeField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector('form');

form.addEventListener('submit', searchForLocation);

// Default location
let target = 'Pune';

// Fetch weather data
const fetchResult = async (targetLocation) => {
  try {
    let url = `https://api.weatherapi.com/v1/current.json?key=10fe6bb22c174f8c9ca160515253009&q=${targetLocation}&aqi=no`;
    const res = await fetch(url);
    const data = await res.json();

    console.log(data); // check API response

    // Extract data
    let locationName = data.location?.name ?? 'Unknown';
    let time = data.location?.localtime ?? '';
    let temp = data.current?.temp_c ?? 'N/A';
    let condition = data.current?.condition?.text ?? 'N/A';

    updateDetails(temp, locationName, time, condition);

  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Location not found or API error.");
  }
}

// Update HTML with fetched data
function updateDetails(temp, locationName, time, condition) {
  let splitDate = time.split(' ')[0] || '';
  let splitTime = time.split(' ')[1] || '';
  let currentDay = splitDate ? getDayName(new Date(splitDate).getDay()) : '';

  temperatureField.innerText = `${temp}°C`;
  locationField.innerText = locationName;
  dateandTimeField.innerText = `${splitDate} ${currentDay} ${splitTime}`;
  conditionField.innerText = condition;
}

// Search bar functionality
function searchForLocation(e) {
  e.preventDefault();
  target = searchField.value.trim();
  if(target) fetchResult(target);
}

// Get day name from number
function getDayName(number) {
  switch(number) {
    case 0: return 'Sunday';
    case 1: return 'Monday';
    case 2: return 'Tuesday';
    case 3: return 'Wednesday';
    case 4: return 'Thursday';
    case 5: return 'Friday';
    case 6: return 'Saturday';
  }
}

// Fetch default weather
fetchResult(target);
