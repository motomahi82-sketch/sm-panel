const modal = document.getElementById("authModal");
const modalTitle = document.getElementById("modalTitle");
const signupFields = document.getElementById("signupFields");
const authNotice = document.getElementById("authNotice");

function openModal(type) {
  modal.classList.add("show");

  if (type === "signup") {
    modalTitle.textContent = "নতুন অ্যাকাউন্ট তৈরি করুন";
    signupFields.hidden = false;
    authNotice.textContent =
      "রেজিস্ট্রেশন চালু করতে নিরাপদ সার্ভার সংযোগ প্রয়োজন।";
  } else {
    modalTitle.textContent = "আপনার অ্যাকাউন্টে লগইন করুন";
    signupFields.hidden = true;
    authNotice.textContent =
      "লগইন চালু করতে নিরাপদ সার্ভার সংযোগ প্রয়োজন।";
  }
}

function closeModal() {
  modal.classList.remove("show");
}

function toggleMenu() {
  document.getElementById("navigation").classList.toggle("open");
}

function handleAuth(event) {
  event.preventDefault();

  authNotice.textContent =
    "অ্যাকাউন্ট সিস্টেম এখনো Backend-এর সাথে সংযুক্ত নয়। পরবর্তী ধাপে নিরাপদভাবে সংযোগ করা হবে।";
}

modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeModal();
  }
});
