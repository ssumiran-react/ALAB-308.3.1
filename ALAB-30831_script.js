// Accomplish the following:
// Loop through all numbers from 1 to 100.
// If a number is divisible by 3, log “Fizz.”
// If a number is divisible by 5, log “Buzz.”
// If a number is divisible by both 3 and 5, log “Fizz Buzz.”
// If a number is not divisible by either 3 or 5, log the number.

for (let i = 1; i <=100; i++){
    if (i % 3 === 0 && i % 5 === 0 ){
        console.log("Fizz Buzz. " + i);
    }else if (i % 3 === 0){
        console.log("Fizz. " + i);
    }else if ( i % 5 === 0 ){
        console.log("Buzz. " + i);
    }else{
        console.log(i);
    }
}
console.log("\n\n");


let csv = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
csv ="Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232";

let row = ""; // I
for (let i = 0; i < csv.length; i++) {

    if (csv[i] === ",") {
        row = row + "\t" + "| ";
    } else {
        row = row + csv[i];
    }
    if (csv[i] === "\n" || csv[i] === "\r" || i === csv.length-1) {
        console.log(row);
        row = "";
    }
}

// put into array[]
let value = "";
let csvArray = [];
let csvRowVal = [];

myLoop:for (let i = 0; i < csv.length; i++) {
  
    if (csv[i] === ",") {
        csvRowVal.push(value);
        value = "";
    } else {
        value = value + csv[i];
    }
    if (csv[i] === "\n" || i === csv.length - 1) {
        csvRowVal.push(value);
        csvArray.push(csvRowVal);
        csvRowVal = [];
        value = "";
        
    }
    
   /*
    switch(csv[i]) {
        case ",":
            csvRowVal.push(value);  //console.log(value +" in , "+csvRowVal);
            value = "";
            continue myLoop;
        case "\n": 
        case "\r":
            csvRowVal.push(value);
            csvArray.push(csvRowVal); //console.log(" in n "+csvArray);
            csvRowVal =[];
            value = "";
            continue myLoop;

            
        default:   
        
            (i+1 == csv.length) ? 
            csvArray.push(csvRowVal.push(value + csv[i])) :
            value = value + csv[i]  ;
            break;
    }
    */
}
console.log("\n\n");
console.log(csvArray);