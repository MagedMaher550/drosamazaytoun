jQuery(document).ready(function () {
	"use strict";

	let indicator = false;
	$(".firstParagraph").hide();
	$(".secondParagraph").hide();
	$(".thirdParagraph").hide();

	$("#firstParagraphBtn").click(function() {
		$(".firstParagraph").toggle('fast');
		indicator = !indicator;
		(indicator) ? $("#firstParagraphBtn").html("Read Less") : $("#firstParagraphBtn").html("Read More");
	});
	
	$("#secondParagraphBtn").click(function() {
		$(".secondParagraph").toggle('fast');
		indicator = !indicator;
		(indicator) ? $("#secondParagraphBtn").html("Read Less") : $("#secondParagraphBtn").html("Read More");
	});

	$("#thirdParagraphBtn").click(function() {
		$(".thirdParagraph").toggle('fast');
		indicator = !indicator;
		(indicator) ? $("#thirdParagraphBtn").html("Read Less") : $("#thirdParagraphBtn").html("Read More");
	});

});