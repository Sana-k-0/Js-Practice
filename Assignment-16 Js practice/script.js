//Ques 1

function power(a,b) {
    return a**b
}

let result = power(2,2);
console.log(result);


//Ques 2

function leapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap year");
  } else {
    console.log("Not a Leap Year");
  }
}


console.log(leapYear(2000));

// //Ques 3

function areaS (a,b,c) {
    return((a + b+ c)/ 2);
}

function areaTri (a ,b ,c ){
    let S = areaS(a ,b ,c );
    let area = Math.sqrt (S * (S - a) * (S - b) * (S - c));
    return area
}

let output = areaTri (4 ,4 ,4 );
console.log(output);

//Ques 4

function calAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}


function calPercentage(m1, m2, m3) {
    let total = m1 + m2 + m3;
    return (total / 300) * 100;
}


function mainFunction() {
    let marks1 = 80;
    let marks2 = 70;
    let marks3 = 90;

    let avg = calAverage(marks1, marks2, marks3);
    let per = calPercentage(marks1, marks2, marks3);

    console.log("Average Marks: " + avg);
    console.log("Percentage: " + per + "%");
}

mainFunction();

//Ques 5

function customIndexOf(str, char) {

    for (let i = 0; i < str.length; i++) {

        if (str[i] === char) {
            return i;   
        }

    }

    return -1;  
}


let show = customIndexOf("hello", "l");

console.log(show);

//Ques 6

function removeVowels(sentence) {
    return sentence.replace(/[aeiouAEIOU]/g, "");
}

console.log(removeVowels("Hello World"));


//Ques 7

function pairsVowel(stri) {
    let count = 0;

    for (let i = 0; i < stri.length - 1; i++) {
        switch (stri[i].toLowerCase()) {
            case 'a': 
            case 'e': 
            case 'i': 
            case 'o': 
            case 'u':
                switch (stri[i+1].toLowerCase()) {
                    case 'a': 
                    case 'e': 
                    case 'i': 
                    case 'o': 
                    case 'u':
                        count++;
                }
        }
    }
    return count;
}

let text = "Pleases read this application and give me gratuity";
console.log(pairsVowel(text));

//Ques 8 


function toMeters(km) {
    let meters = km * 1000;
    console.log("Distance in meters:", meters);
}


function toFeet(km) {
    let feet = km * 3280.84;
    console.log("Distance in feet:", feet);
}


function toInches(km) {
    let inches = km * 39370.1;
    console.log("Distance in inches:", inches);
}


function toCentimeters(km) {
    let cm = km * 100000;
    console.log("Distance in centimeters:", cm);
}


let km = 5;   


toMeters(km);
toFeet(km);
toInches(km);
toCentimeters(km);

//Ques 9

function calOvertime(hoursWorked) {
    let overtimePay = 0;

    if (hoursWorked > 40) {
        let overtimeHours = hoursWorked - 40;
        overtimePay = overtimeHours * 12;
    }

    console.log("Overtime Pay: Rs.", overtimePay);
}


let hoursWorked = 50;

calOvertime(hoursWorked);

//Ques 10

function calculateNotes(amountInHundreds) {
   
    let amount = amountInHundreds * 100;

    
    let hundreds = Math.floor(amount / 100);
    amount = amount % 100;

    
    let fifties = Math.floor(amount / 50);
    amount = amount % 50;

   
    let tens = Math.floor(amount / 10);
    amount = amount % 10;

    console.log("Currency notes to give:");
    console.log("100 Rs notes:", hundreds);
    console.log("50 Rs notes:", fifties);
    console.log("10 Rs notes:", tens);

    if (amount > 0) {
        console.log("Remaining amount cannot be given in available denominations:", amount);
    }
}


let amountInHundreds = 8;
calculateNotes(amountInHundreds);

