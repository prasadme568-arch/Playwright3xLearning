let age=42;
let renu_will_go_to_goa= age>18 ? (age>40 ? "Drink":"Don't Drink") : "No";
console.log(renu_will_go_to_goa);

let url= "https://www.google.com";
let is_https= url.startsWith("https") ? "Secure" : "Not Secure";
console.log(is_https);
let is_Google= url.includes("google") ? "Yes" : "No";
console.log(is_Google); 

let baseUrl="staging";
let launchURL= baseUrl==="Prod" ? "www.prod.com": "www.staging.com";
console.log(launchURL);

let sla=1000;
let responseTime=850;
let slaStatusCode= responseTime<=sla? "SLA Met" : "SLA Not Met";
console.log(slaStatusCode);
//console.log(`Response: ${responseTime}ms, SLA SetValue: ${sla}ms, SLA statusCode: ${slaStatusCode}`);    

console.log(`ResponseTime: ${responseTime}ms, Actual SLA: ${sla}ms, slaStatusCode: ${slaStatusCode}`);

let condition= true;
let result= condition ? "condition is true" : "condition is false";
console.log(result);    

let temp=50;
let weather= temp>30 ? "very HOt" : temp>20 ? "mild Weather": temp>10 ? "Cool weather": "Normal Weather";
console.log(weather);