const applyForm = document.querySelector("#applyForm");
const agreePrivacy = document.querySelector("#agreePrivacy");
const formMessage = document.querySelector("#formMessage");
const applyArea = document.querySelector(".apply-area");

if (applyForm) {
  applyForm.addEventListener("submit", (e) => {
    e.preventDefault();

    formMessage.classList.remove("warning");
    formMessage.textContent = "";

    if (!agreePrivacy.checked) {
      formMessage.textContent = "개인정보 처리방침에 동의해주세요.";
      formMessage.classList.add("warning");
      return;
    }

    applyArea.classList.add("is-success");
  });
}
/* FAQ Accordion */
(() => {
    const faqItems = document.querySelectorAll(".faq-item");
  
    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      const icon = item.querySelector(".faq-question i");
  
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
  
        if (isActive) {
          item.classList.remove("active");
          answer.style.maxHeight = "0px";
  
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-plus");
          return;
        }
  
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
  
        icon.classList.remove("fa-plus");
        icon.classList.add("fa-xmark");
  
        setTimeout(() => {
          faqItems.forEach((faq) => {
            if (faq !== item) {
              const faqAnswer = faq.querySelector(".faq-answer");
              const faqIcon = faq.querySelector(".faq-question i");
  
              faq.classList.remove("active");
              faqAnswer.style.maxHeight = "0px";
  
              faqIcon.classList.remove("fa-xmark");
              faqIcon.classList.add("fa-plus");
            }
          });
        }, 180);
      });
    });
  })();