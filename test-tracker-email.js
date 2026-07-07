const http = require("http");

const projectData1 = JSON.stringify({
  action: "save_tracker",
  data: [
    {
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
    }
  ]
});

const projectData2 = JSON.stringify({
  action: "save_tracker",
  data: [
    {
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
          status: "completed",
          description: "Rigging the Copeland Scroll compressor onto base frame."
        }
      ]
    }
  ]
});

function postTracker(payload) {
  return new Promise((resolve, reject) => {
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

    const req = http.request(options, (res) => {
      res.setEncoding("utf8");
      let body = "";
      res.on("data", (chunk) => body += chunk);
      res.on("end", () => {
        resolve({ statusCode: res.statusCode, body: JSON.parse(body) });
      });
    });

    req.on("error", (e) => reject(e));
    req.write(payload);
    req.end();
  });
}

async function runTests() {
  try {
    console.log("1. Sending initial tracker state (New project created)...");
    const res1 = await postTracker(projectData1);
    console.log("Status Code:", res1.statusCode);
    console.log("Response Body:", res1.body);

    console.log("\nWaiting 3 seconds...");
    await new Promise((r) => setTimeout(r, 3000));

    console.log("2. Sending updated tracker state (Phase 2 completed)...");
    const res2 = await postTracker(projectData2);
    console.log("Status Code:", res2.statusCode);
    console.log("Response Body:", res2.body);

  } catch (err) {
    console.error("Test failed:", err);
  }
}

runTests();
