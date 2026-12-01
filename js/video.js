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


let slider = document.querySelector("#slider");

slider.addEventListener("input", function() {
    video.volume = slider.value / 100;
    document.querySelector("#volume").textContent = slider.value + "%";
});


document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
});


document.querySelector("#slower").addEventListener("click", function() {
    video.playbackRate = video.playbackRate * 0.9;
    console.log(video.playbackRate);
});


document.querySelector("#faster").addEventListener("click", function() {
    video.playbackRate = video.playbackRate / 0.9;
    console.log(video.playbackRate);
});


document.querySelector("#skip").addEventListener("click", function() {
    let nextTime = video.currentTime + 10;

    if (nextTime > video.duration) {
        video.currentTime = 0;
    } 
		else {
        	video.currentTime = nextTime;
    	}

    console.log(video.currentTime);
});


let mute = document.querySelector("#mute");

mute.addEventListener("click", function() {
    if (video.muted) {
        video.muted = false;
        mute.textContent = "Mute";
    } 
		else {
        	video.muted = true;
        	mute.textContent = "Unmute";
    	}
});


document.querySelector("#vintage").addEventListener("click", function() {
    video.classList.add("oldSchool");
});


document.querySelector("#orig").addEventListener("click", function() {
    video.classList.remove("oldSchool");
});
