async function connectWallet() {
  alert("Button is working");

  if (typeof window.ethereum === "undefined") {
    alert("No wallet detected");
    return;
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  alert("Connected: " + accounts[0]);
}
async function connectWallet() {
  alert("Button is working");

  if (typeof window.ethereum === "undefined") {
    alert("No wallet detected");
    return;
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  alert("Connected: " + accounts[0]);
}
async function generateAIAbout() {
  const name = document.getElementById("name").value;
  const skills = document.getElementById("skills").value;
  const projects = document.getElementById("projects").value;

  const prompt = `Write a 3-4 line professional Web3 resume "About Me" section for someone named ${name}, with skills: ${skills}, and projects: ${projects}. Make it impressive for Web3, DAO, NFTs, crypto roles.`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY_HERE"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 150
      })
    });

    const data = await response.json();
    const aiText = data.choices[0].message.content;
    return aiText;
  } catch (err) {
    console.error(err);
    return "Proactive Web3 builder with hands-on experience in crypto projects.";
  }
}

async function generateResume() {
  const name = document.getElementById("name").value;
  const twitter = document.getElementById("twitter").value;
  const skills = document.getElementById("skills").value;
  const projects = document.getElementById("projects").value;

  // Get AI "About Me"
  const aboutMe = await generateAIAbout();

  document.getElementById("resume").innerHTML = `
    <h2>${name}</h2>
    <p><strong>Wallet:</strong> ${connectedWallet || "Not Connected"}</p>
    <p><strong>Twitter:</strong> ${twitter}</p>

    <h3>About Me</h3>
    <p>${aboutMe}</p>

    <h3>Skills</h3>
    <p>${skills}</p>

    <h3>Projects</h3>
    <p>${projects}</p>

    <h3>Proof of Work</h3>
    <p>Wallet verified via MetaMask.</p>
  `;
}