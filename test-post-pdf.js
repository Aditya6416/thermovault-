const http = require("http");

const postData = JSON.stringify({
  formType: "Contact Sizing Inquiry PDF Test",
  name: "Kuldeep Patil",
  phone: "8055010620",
  email: "info@thermovaultsystems.com",
  businessType: "Pharma Vaccine Storage",
  roomCapacity: "Medium (10 - 50 MT)",
  requirements: "Please attach a PDF document with the official logo, structured fields, alternate row styling, and a clean professional footer."
});

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/api/contact",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(postData),
  },
};

console.log("Sending POST request to http://localhost:3000/api/contact...");

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
  res.setEncoding("utf8");
  let body = "";
  res.on("data", (chunk) => {
    body += chunk;
  });
  res.on("end", () => {
    console.log("BODY RECEIVED:");
    console.log(body);
  });
});

req.on("error", (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();
