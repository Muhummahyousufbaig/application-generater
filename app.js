function generateApplication() {
  const type = document.getElementById("type").value;
  const subject = document.getElementById("subject").value;
  const name = document.getElementById("name").value;
  const to = document.getElementById("to").value;
  const school = document.getElementById("school").value;
  const city = document.getElementById("city").value;
  const town = document.getElementById("town").value;
  const reason = document.getElementById("reason").value;

  let bodyText = "";

  if (type === "leave") {
    bodyText = `${reason}\n\nI kindly request you to grant me leave.`;
  } else if (type === "job") {
    bodyText = `${reason}\n\nI would be grateful if you consider my job application.`;
  } else {
    bodyText = `${reason}\n\nI kindly request you to consider my application.`;
  }

  let application = `
To,
${to}
${school}
${town}, ${city}

Subject: ${subject}

Respected Sir/Madam,

${bodyText}

Thanking you.

Yours Obediently,
${name}
  `;

  document.getElementById("output").innerText = application;
}
