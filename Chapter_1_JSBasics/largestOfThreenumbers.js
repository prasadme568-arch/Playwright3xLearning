const num1=require("fs").readFileSync(0, "utf-8");
const num2=require("fs").readFileSync(0, "utf-8");
const num3=require("fs").readFileSync(0, "utf-8");

if (num1>num2 && num1>num3)
{
  console.log("The lasrget number is num1");
}
else if (num2>num1 && num2>num3)
{
 console.log("The largest number is num2");
}
else
{
 console.log("The largest number is num3");
}
