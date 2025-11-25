	var node = null;
	var textnode = null;
	
	var toastWidth = function(node) {
		
		var toastWidth;
		var toastWidthInt;
		
		console.log("Width of Toast = " + $("#Toast").css("width"));
		toastWidth = $("#Toast").css("width");
		toastWidthInt = parseInt(toastWidth.substr(0, toastWidth.indexOf("px")));
		toastWidthInt = Math.round(toastWidthInt + toastWidthInt/3);
		console.log("New Width of Toast = " + toastWidthInt.toString() + "px");
		node.style["width"] = toastWidthInt.toString() + "px";
		node.className = "show";
	}	
		
	var textDim = function(text, fontSize) {
		var text = document.createElement("div");
		document.body.appendChild(text);
		text.style.fontSize = fontSize;
		text.style.position = "absolute";
		text.innerHTML = text;
		var dim = {
			width : text.clientWidth,
			height : text.clientHeight
		};
		document.body.removeChild(text);
		text = null;
		return dim;
	};

	var showToast = function(parent, msg) {
		if ((eval(preferences.toasts) == true && eval(vars.modal) == false) 
				|| eval(vars.help) == true || eval(vars.exit) == true) {
			var fontSize;
			var top = "auto";
			var height = "auto";
			var radius = "40px";
			if (parent == "Playlist" || !navigator.userAgent.includes("Mobile")  && !navigator.userAgent.includes("Samsung")) {
				if (preferences.country == "ar") {
					fontSize = "20px";
				} else {
					fontSize = "16px";
				}
			} else {
				switch (window.orientation) {
				case 0:
				case 180:
					if (!navigator.userAgent.includes("Mobile") && navigator.userAgent.includes("Samsung")) {
						top = "18px";
						height = "36px";
						radius = "30px";
						if (preferences.country == "ar") {
							fontSize = "30px";
						} else {
							fontSize = "24px";
						}	
					} else {
						top = "24px";
						height = "64px";
						radius = "60px";
						if (preferences.country == "ar") {
							fontSize = "48px";
						} else {
							fontSize = "40px";
						}	
					}	
					break;
				default:
					if (!navigator.userAgent.includes("Mobile") && navigator.userAgent.includes("Samsung")) {
						top = "12px";
						height = "12px";
						radius = "24px";
						if (preferences.country == "ar") {
							fontSize = "20px";
						} else {
							fontSize = "16px";
						}	
					} else {
						if (preferences.country == "ar") {
							fontSize = "24px";
						} else {
							fontSize = "20px";
						}	
					}	
					break;
				}
			}	
			var dimToast = textDim(msg, fontSize);
			console.log("Width of text for toast: " + dimToast.width);
			console.log("Parent node for toast: " + parent);
			var parent = document.getElementById(parent);
			if (parent != null) {
				if (node != null) {
					node.remove();
				}	
				node = document.createElement("div");
				node.setAttribute("id", "Toast");
//				node.style["min-width"] = (dimToast.width * 1.0) + "px";
//				node.style["width"] = msg.length*12 + "px";
				node.style["padding-top"] = top;
				node.style["min-height"] = height;
				node.style["border-radius"] = radius;
				node.style["font-size"] = fontSize;
				textnode = document.createTextNode(msg);
				node.appendChild(textnode);
				setTimeout(toastWidth, 500, node);
				parent.appendChild(node);
				setTimeout(function() {	node.className = node.className.replace("show", ""); }, 3000);
			} else {
				console.log("Error - parent node not found, cannot display toast!!!");
			}
		}
	};
