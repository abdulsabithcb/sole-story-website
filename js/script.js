// JavaScript Document
let currentAngle1 = 0;
let forward1 = true;
let currentAngle2 = 0;
let forward2 = true;
let currentAngle3 = 0;
let forward3 = true;
let currentAngle4 = 0;
let forward4 = true;


//header(from here)
$(document).ready(function(){
	$(".toggle_img").click(function(){
		$(".toggle_menu").slideToggle();
	})
});
//header(till here)


//glallery(from here)
function openModal(imageSrc) {
    let modal = document.getElementById("myModal");
    let modalImg = document.getElementById("modalImage");
    modal.style.display = "block";
    modalImg.src = imageSrc;
}
function closeModal() {
    let modal = document.getElementById("myModal");
    modal.style.display = "none";
}
//gallery(till here)


//footer(from here)
$(document).ready(function(){
	$(".footer_toggle_head1").click(function(){
		$(".toggle_menu1").slideToggle();
		const image = document.getElementById('rotate_img1');
		if(forward1){
			currentAngle1 += 180;
		}
		else{
			currentAngle1 -= 180;
		}
		image.style.transform = `rotate(${currentAngle1}deg)`;
		forward1 = !forward1;
	})
});
$(document).ready(function(){
	$(".footer_toggle_head2").click(function(){
		$(".toggle_menu2").slideToggle();
		const image = document.getElementById('rotate_img2');
		if(forward2){
			currentAngle2 += 180;
		}
		else{
			currentAngle2 -= 180;
		}
		image.style.transform = `rotate(${currentAngle2}deg)`;
		forward2 = !forward2;
	})
});
$(document).ready(function(){
	$(".footer_toggle_head3").click(function(){
		$(".toggle_menu3").slideToggle();
		const image = document.getElementById('rotate_img3');
		if(forward3){
			currentAngle3 += 180;
		}
		else{
			currentAngle3 -= 180;
		}
		image.style.transform = `rotate(${currentAngle3}deg)`;
		forward3 = !forward3;
	})
});
$(document).ready(function(){
	$(".footer_toggle_head4").click(function(){
		$(".toggle_menu4").slideToggle();
		const image = document.getElementById('rotate_img4');
		if(forward4){
			currentAngle4 += 180;
		}
		else{
			currentAngle4 -= 180;
		}
		image.style.transform = `rotate(${currentAngle4}deg)`;
		forward4 = !forward4;
	})
});
//footer(till here)