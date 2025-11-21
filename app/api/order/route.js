export async function POST(request) {
  try {
    const data = await request.json();

    const required = ["name", "phone", "wilaya", "address", "quantity", "price"];
    const missing = required.filter((k) => !data?.[k]);
    if (missing.length > 0) {
      return new Response(
        JSON.stringify({ message: `???? ?????: ${missing.join(", ")}` }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // In real world: store in DB or send to CRM/WhatsApp.
    console.log("New order:", data);

    return new Response(
      JSON.stringify({ message: "?? ?????? ????? ????? ?? ???????" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    return new Response(
      JSON.stringify({ message: "???? ?????? ?????" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
