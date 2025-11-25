
var strings_nls;

var strings_en = {
	about : "About",
	settings : "Settings",
	help : "Help",
	exit : "Exit",
	language : "Language",
	messages : "Messages",
	sound : "Sound",
	apply: "Apply",
	cancel : "Cancel",
	about1 : "Cross Platform Radio Player",
	about2: "Created by Yoda",
	about3: "&#0169; All Rights Reseved",
	ttsv: "Tap to start Video",
	stcv: "Swipe to close Video",
	safvc: "Swipe again for Video Controls",
	cttea: "Close Tab to exit App",
	hics: "Help is coming soon..."
};

var strings_de = {
		about : "&Uuml;ber",
		settings : "Optionen",
		help : "Hilfe",
		exit : "Ende",
		language : "Sprache",
		messages : "Hinweise",
		sound : "Sound",
		apply: "Speichern",
		cancel : "Abbrechen",
		about1 : "Multiplattform Radio Player",
		about2: "Entwickelt von Yoda",
		about3: "&#0169; Alle Rechte Vorbehalten",
		ttsv: "Zum Starten antippen",
		stcv: "Zum Beenden wischen",
		safvc: "Für Video Steuerung nochmals wischen",
		cttea: "Zum Verlassen Tab schliessen",
		hics: "Hilfe kommt bestimmt bald..."
	};

var strings_it = {
		about : "Questo",
		settings : "Optioni",
		help : "Aiuto",
		exit : "Uscita",
		language : "Lingua",
		messages : "Messaggi",
		sound : "Suono",
		apply: "Applicare",
		cancel : "Annulla",
		about1 : "Multipiattaforma Lettore Radio",
		about2: "Sviluppato da Yoda",
		about3: "&#0169; Tutti i Diritti riservati",
		ttsv: "Toccare per iniziare",
		stcv: "Scorrere per finire",
		safvc: "Scorrere di nuovo per il controllo video",
		cttea: "chiudi la scheda per uscire",
		hics: "Aiuto disponibile a breve..."
	};

var strings_ar = {
		about : "حول",
		settings : "الإعدادات",
		help : "النجدة",
		exit : "خروج",
		language : "اختيار اللغة",
		messages : "الإخطارات",
		sound : "صوت",
		apply: "تنطبق",
		cancel : "إلغاء",
		about1 : "مشغل راديو متعدد المنصات",
		about2: "تم إنشاؤها بواسطة يودا",
		about3: "&#0169; كل الحقوق محفوظة",
		ttsv: "انقر لبدء الفيديو",
		stcv: "اسحب لإغلاق الفيديو",
		safvc: "اسحب مرة أخرى للتحكم في الفيديو",
		cttea: "إغلاق علامة التبويب للخروج",
		hics: "ستتوفر المساعدة قريبًا"
	};

var labels = [
	"label",
	"about",
	"settings",
	"help",
	"exit",
	"language",
	"messages",
	"sound",
	"apply",
	"cancel",
	"about1",
	"about2",
	"about3"
];

var setLanguage = function() {
	console.log("Set Language Parts");
	console.log("Country = " + preferences.country);
	$("#" + preferences.country).prop("checked", true);
	strings_nls = eval("strings_" + preferences.country);

	/* Serve html templates */
	for (var i = 0; i < labels.length; i++) {
		$("#" + labels[i]).html(strings_nls[labels[i]]);
	}
	$("#settingsheader").html(strings_nls.settings);
};

var setLabel = function(name, value) {
	console.log("setting " + name + " to: " + value);
	strings_nls[name] = value;
};

var getLabel = function(name) {
	if (name == "*") {
		return strings_nls;
	} else {
		return strings_nls[name];
	}
};


var init = function(preferences) {
	preferences = preferences;
};


