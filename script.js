const servers = [
    { name: "web-01", city: "Mumbai", status: "up", load: 42 },
    { name: "web-02", city: "Delhi", status: "down", load: 0 },
    { name: "db-01", city: "Bengaluru", status: "up", load: 78 },
    { name: "cache-01", city: "Chennai", status: "up", load: 23 },
    { name: "mail-01", city: "Pune", status: "down", load: 0 },
];
const profileJson = `{
  "name": "Asha Traders",
  "plan": "Business",
  "domains": ["ashatraders.example", "ashashop.example"],
  "contact": { "person": "Asha Rao", "email": "asha@ashatraders.example" }
}`;
const rows = document.getElementById("rows");
const button = document.getElementById("toggle");
let downOnly = false;
function showServers() {
    rows.innerHTML = "";
    for (const server of servers) {
        if (downOnly && server.status !== "down") continue;
        const row = rows.insertRow();
        row.insertCell().textContent = server.name;
        row.insertCell().textContent = server.city;
        const status = row.insertCell();
        status.textContent = server.status;
        status.className = server.status;
        row.insertCell().textContent = server.load + "%";
    }
    const downCount = servers.filter((s) => s.status === "down").length;
    document.getElementById("count").textContent = `Servers down: ${downCount}`;
}
function showClient() {
    const client = JSON.parse(profileJson);
    document.getElementById("name").textContent =
        `Name: ${client?.name ?? "Unknown"}`;
    document.getElementById("domain").textContent =
        `First domain: ${client?.domains?.[0] ?? "No domain"}`;
    document.getElementById("phone").textContent =
        `Phone: ${client?.contact?.phone ?? "No phone on file"}`;
}
button.addEventListener("click", () => {
    downOnly = !downOnly;
    button.textContent = downOnly ? "Show all servers" : "Show down servers only";
    showServers();
});
showServers();
showClient();