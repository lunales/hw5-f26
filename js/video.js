var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;

});

document.querySelector("#play").addEventListener("click", function() {
	video.play();
	document.querySelector("#volume").textContent = (video.volume * 100) + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
});

