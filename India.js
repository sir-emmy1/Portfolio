// Contact information
const phoneNumber = "2348054548891"; // Replace with your mom’s number (Nigeria format)
const emailAddress = "siremmy7111@yahoo.com"; // Replace with her actual email

// Get form inputs
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");

// Buttons
const whatsappBtn = document.getElementById("whatsappBtn");
const smsBtn = document.getElementById("smsBtn");
const emailBtn = document.getElementById("emailBtn");
const callBtn = document.getElementById("callBtn");

// Popup element
const popup = document.getElementById("popup");

// Function to show popup message
function showPopup(text = "✅ Message ready to send!") {
  popup.textContent = text;
  popup.classList.add("show");
  setTimeout(() => popup.classList.remove("show"), 2500);
}

// Function to show "Your message has been sent"
function messageSent() {
  setTimeout(() => {
    showPopup("✅ Your message has been sent!");
  }, 2000); // show this after 2 seconds
}

// --- WhatsApp ---
whatsappBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before sending your message.");
    return;
  }

  const text = `Hello, my name is ${name}.\nEmail: ${email}\n\n${message}`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  showPopup("✅ Opening WhatsApp...");
  window.open(url, "_blank");
  messageSent();
});

// --- SMS ---
smsBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before sending your message.");
    return;
  }

  const smsBody = encodeURIComponent(`From: ${name} (${email})\n${message}`);
  const url = `sms:${phoneNumber}?body=${smsBody}`;
  showPopup("✅ Opening SMS app...");
  window.open(url, "_self"); // works on mobile devices
  messageSent();
});

// --- Email ---
emailBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before sending your message.");
    return;
  }

  const subject = encodeURIComponent(`Message from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  const url = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  showPopup("✅ Opening email app...");
  window.open(url, "_self");
  messageSent();
});

// --- Call ---
callBtn.addEventListener("click", () => {
  const url = `tel:${phoneNumber}`;
  showPopup("📞 Opening phone dialer...");
  window.open(url, "_self");
  messageSent();
});