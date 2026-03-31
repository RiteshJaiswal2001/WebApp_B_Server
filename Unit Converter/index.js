console.log("Unit Converter.");

// Length: millimeter, centimeter, meter, kilometer, inch, foot, yard, mile.

const value = 1000;

const from = "millimeter";

const to = "yard";

const lengthInMeter = {
  millimeter: 0.001,
  centimeter: 0.01,
  meter: 1,
  kilometer: 1000,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.34,
};

function inLength(value, from, to) {
  const meter = value * lengthInMeter[from];

  const result = meter / lengthInMeter[to];
  console.log(result);
  
}

// inLength(value,from,to)


// Weight: milligram, gram, kilogram, ounce, pound.

const weightInGram = {
    "milligram": 0.001, 
    "gram": 1, 
    "kilogram": 1000, 
    "ounce": 28.3495, 
    "pound": 453.592
}

function inWeight(value,from,to) {
    const gram = value * weightInGram[from]
    const result = gram / weightInGram[to]
    console.log(result);
    
}
inWeight(10,"ounce","milligram")


// Temperature: Celsius, Fahrenheit, Kelvin.

