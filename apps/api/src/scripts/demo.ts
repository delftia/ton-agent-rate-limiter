interface DemoResponse {
  ok?: boolean;
  code?: string;
}

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";

async function main() {
  await fetch(`${baseUrl}/reset`, { method: "POST" });

  for (let i = 0; i < 8; i++) {
    const response = await fetch(`${baseUrl}/execute`, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        text: "send 1 TON to EQCdemoAddress1111111111111111111111111111"
      })
    });

    const payload = (await response.json()) as DemoResponse;
    console.log(`[${i + 1}]`, payload.ok === false ? payload.code : "PASS");
  }

  const status = await fetch(`${baseUrl}/status`).then((r) => r.json());
  console.log("Final status:", status);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
