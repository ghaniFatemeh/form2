jalaliDatepicker.startWatch({
  minDate: "attr",
  maxDate: "attr"
});

const btn = document.querySelector("#btn");
const validator = (event) => {
  const fname = document.querySelector("#firstName");
  const lname = document.querySelector("#lastName");
  const phN = document.querySelector("#phoneNumber");
  const email = document.querySelector("#email");
  const password = document.querySelector("#password");
  const birthday = document.querySelector("#date");
  [fname, lname, phN, email, password, birthday].forEach((input) =>
    input.classList.remove("is-invalid")
  );
  const fNamefeedback = fname.nextElementSibling;
  if (!fname.value.trim()) {
    fNamefeedback .textContent = "لطفا نام را وارد کنید";
    fname.classList.add("is-invalid");
  } else if (!/^[آ-ی]+([‌ ]?[آ-ی]+)*$|^$/.test(fname.value.trim())) {
    fNamefeedback .textContent = "لطفا نام را فارسی وارد کنید";
    fname.classList.add("is-invalid");
  }
  const lNamefeedback = lname.nextElementSibling;
  if (!lname.value.trim()) {
    lNamefeedback.textContent = "لطفا نام خانوادگی را وارد کنید";
    lname.classList.add("is-invalid");
  } else if (!/^[آ-ی]+([‌ ]?[آ-ی]+)*$/.test(lname.value.trim())) {
    lNamefeedback.textContent = "لطفا نام خانوادگی را فارسی وارد کنید";
    lname.classList.add("is-invalid");
  }
  const birthdayfeedback = birthday.nextElementSibling;
  if (!birthday.value.trim()) {
    birthdayfeedback.textContent = "لطفا سال تولد خود را وارد کنید";
    birthday.classList.add("is-invalid");
  }
  const phNfeedback = phN.nextElementSibling;
  if (!phN.value.trim()) {
    phNfeedback.textContent = "لطفا شماره تلفن را وارد کنید";
    phN.classList.add("is-invalid");
  } else if (!/^09\d{9}$/.test(phN.value.trim())) {
    phNfeedback.textContent = "لطفا شماره تلفن را صحیح وارد کنید (مثال: 09123456789)";
    phN.classList.add("is-invalid");
  }
  const emailfeedback = email.nextElementSibling;
  if (!email.value.trim()) {
    emailfeedback.textContent = "لطفا ایمیل را وارد کنید";
    email.classList.add("is-invalid");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    emailfeedback.textContent = "لطفا ایمیل را صحیح وارد کنید";
    email.classList.add("is-invalid");
  }
  const passwordfeedback = password.nextElementSibling;
  if (!password.value.trim()) {
    passwordfeedback.textContent= "لطفا رمز عبور را وارد کنید";
    password.classList.add("is-invalid");
  } else if (
    !/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password.value.trim())
  ) {
    passwordfeedback.textContent = "رمز عبور باید حداقل ۸ کاراکتر، شامل عدد و حروف انگلیسی و حداقل یک حرف بزرگ باشد";
    password.classList.add("is-invalid");
  }
  
  const hasInvalid = document.querySelector(".is-invalid");
  if (hasInvalid) {
    event.preventDefault();
  }else{alert("فرم با موفقیت ارسال شد!");}
  
};

btn.addEventListener("click", validator);
