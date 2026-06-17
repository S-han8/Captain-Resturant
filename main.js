function validation() {
    var name = document.getElementById("Name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var msg = document.getElementById("mahmoud");

    msg.setAttribute("class","zero");

    if(name=="" && email=="" && subject==""){
        msg.innerHTML = "Please fill the form";
        return false;
    } else if (name.length < 3) {
        msg.innerHTML = "Your Name must be at least 3 characters";
        return false;
    } else if(email.indexOf("@") == -1 || email.indexOf(".") == -1){
        msg.innerHTML = "Enter Your Email correctly";
        return false;
    } else if(subject.length < 3){
        msg.innerHTML = "Subject must be at least 3 characters";
        return false;
    }

    // لو كل حاجة صح
    msg.innerHTML = "Form submitted successfully!";
    return true;
}

// ربط التحقق بالفورم
document.getElementById("contactForm").addEventListener("submit", function(e){
    if(!validation()){
        e.preventDefault(); // منع الإرسال لو فيه خطأ
    }
});