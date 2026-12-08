// Reservation Form 
$("#reservation-form").validator().on("submit", function (event) {
    if (event.isDefaultPrevented()) {
		formError();
    } else {
        event.preventDefault();
        reservationSubmitForm();
    }
});

function reservationSubmitForm(){
    var fname = $("#rfname").val();
	var lname = $("#rlname").val();
    var email = $("#remail").val();
    var phone = $("#rphone").val();
	var address = $("#raddress").val();
	var zipcode = $("#rzipcode").val();
    var city = $("#rcity").val();
    var select_service = $("#rselect-service").val();
	var date = $("#rdate").val();
	var time = $("#rtime").val();

	var fullName = $.trim(fname + " " + lname);
	var lines = [
		"Hello Hashtag Salon Pilani, I would like to request an appointment:",
		"Name: " + fullName,
		"Phone: " + phone,
		"Service: " + select_service,
		"Date: " + date + " | Time: " + time
	];
	if (email) { lines.push("Email: " + email); }
	if (address || city || zipcode) {
		lines.push("Location: " + $.trim(address + " " + city + " " + zipcode));
	}
	var waUrl = "https://wa.me/917357459046?text=" + encodeURIComponent(lines.join("\n"));
	window.open(waUrl, "_blank", "noopener");
	reservationFormSuccess();
}

function reservationFormSuccess(){
    $("#reservation-form")[0].reset();
    reservationSubmitMSG(true, "Redirecting to WhatsApp to confirm your appointment with Hashtag Salon Pilani.");
	setTimeout(function() { $('#appointment').modal('hide'); }, 3000);
}
function reservationFormError(){
    $("#reservation-form").removeClass().addClass('animated').one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
        $(this).removeClass();
    });
}
function reservationSubmitMSG(valid, msg){
    if(valid){
        var msgClasses = "h3 text-center tada animated text-success";
    } else {
        var msgClasses = "h3 text-center text-danger";
    }
    $("#msgSubmitRes").removeClass().addClass(msgClasses).text(msg);
}



// Contact Form

$("#contactForm").validator().on("submit", function (event) {
    if (event.isDefaultPrevented()) {
		formError();
    } else {
        event.preventDefault();
        submitForm();
    }
});


function submitForm(){
    var fname = $("#fname").val();
	var lname = $("#lname").val();
    var contact = $("#email").val();
    var message = $("#message").val();

	var fullName = $.trim(fname + " " + lname);
	var lines = [
		"Hello Hashtag Salon Pilani, enquiry from website:",
		"Name: " + fullName,
		"Contact: " + contact,
		"Message: " + message
	];
	var waUrl = "https://wa.me/917357459046?text=" + encodeURIComponent(lines.join("\n"));
	window.open(waUrl, "_blank", "noopener");
	formSuccess();
}

function formSuccess(){
    $("#contactForm")[0].reset();
    submitMSG(true, "Redirecting to WhatsApp to send your enquiry to Hashtag Salon Pilani.")
}
function formError(){
    $("#contactForm").removeClass().addClass('animated').one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
        $(this).removeClass();
    });
}
function submitMSG(valid, msg){
    if(valid){
        var msgClasses = "h3 text-center tada animated text-success";
    } else {
        var msgClasses = "h3 text-center text-danger";
    }
    $("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
}