const h2 = document.querySelector(".h2");

const messages = [
      "😂 You Have Been Fooled!",
      "🎉 Surprise!",
      "🚀 Too Cool for This Site!",
      "😎 Access Denied: You're Awesome!",
      "🔥 This page is on fire!"
    ];
while (true) {
    setInterval(() => {
      h2.textContent = messages[index];
      index = (index + 1) % messages.length; // loop back to start
    }, 2000);
}
