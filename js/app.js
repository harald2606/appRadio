
vars.height = window.screen.height;
vars.width = window.screen.width;
console.log("Screen height: " + vars.height);
console.log("Screen width: " + vars.width);

	var play = {
		player1: "",
		player3: "",
		play1: false,
		play3: false
	};


$(document).ready(function() {
	
	if (checkCookies() != true) {
		openCookies();
	}
	readPreferences();
	window.addEventListener("orientationchange", orientationChanged, false);
	if (navigator.userAgent.includes("Android") || navigator.userAgent.includes("Mobile")) {
		addTouchEventListener(document.getElementById("Player"));
	// Process all events since iPad broadcasts MAC OS X	
	} else {
		addMouseEventListener(document.getElementById("Player"));
		addTouchEventListener(document.getElementById("Player"));		
	}
	trimContent();
	setLanguage();
	playSound(true, false);
	showToast("Playlist", strings_nls.ttsv);
	
	play.player1 = document.getElementById('Live1')
	play.player3 = document.getElementById('Live3')
});
	
var orientationChanged = function() {
	setTimeout(trimContent, 400);
	showToast("Playlist", strings_nls.ttsv);
};

var trimContent = function() {
	switch (window.orientation) {
	case 0:
	case 180:
		$("#Header").css("width", "88%");
		$("#Spacer").css("height", "24px");
		$("#Drawer").css("left", "5%");
		$("#Logo").css("right", "5%");
		$("#About").css("top", "96px");
		break;
	default:
		$("#Header").css("width", "94%");
		$("#Spacer").css("height", "0px");
		$("#Drawer").css("left", "12%");
		$("#Logo").css("right", "12%");
		$("#About").css("top", "52px");
		break;
	}
};

var openCookies = function() {
	if (eval(vars.modal) != true) {
		Cookies.style.display = "block";
		vars.cookies = true;
		vars.modal = true;
	}
};

var closeCookies = function() {
	Cookies.style.display = "none";
	vars.cookies = false;
	vars.modal = false;
};

var playSWR = function(num) {
	if (eval(vars.modal) != true) {
		if (num == 1) {
			$("#Start1").remove();
			$("#SWR1-Start").append('<img id="Start1" src="img/pause100.png" onclick="pauseSWR(1)"></img>');
			$("#Forward1").remove();
			$("#Start3").remove();
			$("#SWR3-Start").append('<img id="Start3" src="img/start100.png" onclick="playSWR(3)"></img>');
			$("#Forward3").remove();
			$("#SWR3-Forward").append('<img id="Forward3" src="img/forward100.png" onclick="forwardSWR(3)"></img>');

			$("#Sound-static").css("visibility", "hidden");
			$("#Sound-animated").css("visibility", "visible");
			play.player1.play();
			play.player3.pause();
			play.play1 = true;
			play.play3 = false;
		} else {
			$("#Start3").remove();
			$("#SWR3-Start").append('<img id="Start3" src="img/pause100.png" onclick="pauseSWR(3)"></img>');
			$("#Forward3").remove();
			$("#Start1").remove();
			$("#SWR1-Start").append('<img id="Start1" src="img/start100.png" onclick="playSWR(1)"></img>');
			$("#Forward1").remove();
			$("#SWR1-Forward").append('<img id="Forward1" src="img/forward100.png" onclick="forwardSWR(1)"></img>');

			$("#Sound-static").css("visibility", "hidden");
			$("#Sound-animated").css("visibility", "visible");
			play.player3.play();
			play.player1.pause();
			play.play3 = true;
			play.play1 = false;
		}
	}
}	
	
var pauseSWR = function(num) {
	if (num == 1) {
		$("#Start1").remove();
		$("#SWR1-Start").append('<img id="Start1" src="img/start100.png" onclick="playSWR(1)"></img>');
		$("#SWR1-Forward").append('<img id="Forward1" src="img/forward100.png" onclick="forwardSWR(1)"></img>');

		$("#Sound-static").css("visibility", "visible");
		$("#Sound-animated").css("visibility", "hidden");
		play.player1.pause();
		play.play1 = true;
		play.play3 = false;
	} else {
		$("#Start3").remove();
		$("#SWR3-Start").append('<img id="Start3" src="img/start100.png" onclick="playSWR(3)"></img>');
		$("#SWR3-Forward").append('<img id="Forward3" src="img/forward100.png" onclick="forwardSWR(3)"></img>');

		$("#Sound-static").css("visibility", "visible");
		$("#Sound-animated").css("visibility", "hidden");
		play.player3.pause();
		play.play3 = true;
		play.play1 = false;
	}	
}	

var forwardSWR = function(num) {
	if (eval(vars.modal) != true) {
		if (num == 1) {
			$("#Forward1").remove();
			$("#SWR1-Forward").append('<img id="Forward1" src="img/stop100.png" onclick="stopSWR(1)"></img>');
			$("#Start1").remove();
			$("#Start3").remove();
			$("#SWR3-Start").append('<img id="Start3" src="img/start100.png" onclick="playSWR(3)"></img>');
			$("#Forward3").remove();
			$("#SWR3-Forward").append('<img id="Forward3" src="img/forward100.png" onclick="forwardSWR(3)"></img>');

			$("#Sound-static").css("visibility", "hidden");
			$("#Sound-animated").css("visibility", "visible");
			play.player1.play();
			play.player3.pause();
			play.play1 = true;
			play.play3 = false;
		} else {
			$("#Forward3").remove();
			$("#SWR3-Forward").append('<img id="Forward3" src="img/stop100.png" onclick="stopSWR(3)"></img>');
			$("#Start3").remove();
			$("#Start1").remove();
			$("#SWR1-Start").append('<img id="Start1" src="img/start100.png" onclick="playSWR(1)"></img>');
			$("#Forward1").remove();
			$("#SWR1-Forward").append('<img id="Forward1" src="img/forward100.png" onclick="forwardSWR(1)"></img>');

			$("#Sound-static").css("visibility", "hidden");
			$("#Sound-animated").css("visibility", "visible");
			play.player3.play();
			play.player1.pause();
			play.play3 = true;
			play.play1 = false;
		}
	}		
}	
	
var stopSWR = function(num) {
	if (num == 1) {
		$("#Forward1").remove();
		$("#SWR1-Forward").append('<img id="Forward1" src="img/forward100.png" onclick="forwardSWR(1)"></img>');
		$("#SWR1-Start").append('<img id="Start1" src="img/start100.png" onclick="playSWR(1)"></img>');

		$("#Sound-static").css("visibility", "visible");
		$("#Sound-animated").css("visibility", "hidden");
		play.player1.pause();
		play.play1 = true;
		play.play3 = false;
	} else {
		$("#Forward3").remove();
		$("#SWR3-Forward").append('<img id="Forward3" src="img/forward100.png" onclick="forwardSWR(3)"></img>');
		$("#SWR3-Start").append('<img id="Start3" src="img/start100.png" onclick="playSWR(3)"></img>');

		$("#Sound-static").css("visibility", "visible");
		$("#Sound-animated").css("visibility", "hidden");
		play.player3.pause();
		play.play3 = true;
		play.play1 = false;
	}	
}	

var openAbout = function() {
	closeSidebar();
	About.style.display = "block";
	vars.about = true;
	vars.modal = true;
};

var closeAbout = function() {
	About.style.display = "none";
	vars.about = false;
	vars.modal = false;
};

var openSidebar = function() {
	if (eval(vars.modal) != true) {
		Sidebar.style.width = "224px";
		$("#Sidebar").focus();
		vars.sidebar = true;
		vars.modal = true;
	}
};

var closeSidebar = function() {
	Sidebar.style.width = "0px";
	vars.sidebar = false;
	vars.modal = false;
};

var openSettings = function() {
	closeSidebar();
	Settings.style.display = "block";
	setToggles();
	vars.settings = true;
	vars.modal = true;
};

var closeSettings = function() {
	Settings.style.display = "none";
	playSound(true, false);
	vars.settings = false;
	vars.modal = false;
};

var storeSettings = function() {
	preferences.country = $("input[name='country']:checked").val();
	preferences.toasts = $("#Toasts").is(":checked");
	preferences.sound = $("#Sound").is(":checked");
	storePreferences();
	setLanguage();
	closeSettings();
};

var showHelp = function() {
	vars.help = true;
	closeSidebar();
	showToast("Playlist", strings_nls.hics);
	vars.help = false;
}

var showExit = function() {
	vars.exit = true;
	closeSidebar();
	showToast("Playlist", strings_nls.cttea);
	vars.exit = false;
}

var playSound = function(play, immediate) {
	if (eval(immediate) == true) {
		var sound = $("#Sound").is(":checked");
		if (sound == true) {
			Posada.play();
		} else {
			Posada.pause();
		}
	} else {
		if (eval(play) == true && eval(preferences.sound) == true) {
			Posada.play();
		} else {
			Posada.pause();
		}
	}
};

var setToggles = function() {
	$("#Toasts").prop("checked", eval(preferences.toasts));
	$("#Sound").prop("checked", eval(preferences.sound));
	console.log("Set Toggles");
};
