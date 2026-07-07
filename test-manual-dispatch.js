const http = require("http");

const payload = JSON.stringify({
  action: "send_client_update",
  data: {
    project: {
      id: "test-project-123",
      name: "Test Cold Room Project",
      clientEmail: "info@thermovaultsystems.com",
      milestones: [
        {
          title: "Phase 1: Sizing Sump",
          date: "Jun 18, 2026",
          status: "completed",
          description: "Calculated heat loads and panel joints thickness."
        },
        {
          title: "Phase 2: Rinsing Rigging",
          date: "Jun 20, 2026",
          status: "current",
          description: "Rigging the Copeland Scroll compressor onto base frame."
        }
      ]
    },
    customMessage: "Dear Client, our team has completed structural assembly and is moving on to pipeline rigging. The installation is fully on track."
  }
});

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/api/thermo-admin",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(payload),
  },
};

console.log("Sending manual client update dispatch POST request...");

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.setEncoding("utf8");
  let body = "";
  res.on("data", (chunk) => body += chunk);
  res.on("end", () => {
    console.log("BODY RECEIVED:");
    console.log(body);
  });
});

req.on("error", (e) => console.error("Problem with request:", e.message));
req.write(payload);
req.end();
