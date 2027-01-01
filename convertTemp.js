function celsiusToFahrenheit(celsius){
    let count = (celsius/5)*9
    return count + 32
}

function fahrenheitToCelsius(fahrenheit){
    let count = (fahrenheit - 32)/9
    return count * 5
}

formatTemperature(Value,unit){
if(value >= -273.15 && (unit == 'C'||unit == 'c')){
    return value + " C"
}else if(value >= -459.67 && (unit == 'F'||unit == 'f')){
    return value + " F"
}
}

const fahrenheit = celsiusToFahrenheit(25);
console.log(formatTemperature(fahrenheit, 'F'));
const celsius = fahrenheitToCelsius(68);
console.log(formatTemperature(celsius, 'C'));
const freezingFahrenheit = celsiusToFahrenheit(0);
console.log(formatTemperature(freezingFahrenheit, 'F'));
const freezingCelsius = fahrenheitToCelsius(32);
console.log(formatTemperature(freezingCelsius, 'C'));