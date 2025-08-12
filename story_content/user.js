window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const button = object('5w1VxWN30bu');
var player = GetPlayer();
var name = player.GetVar("Name") || "";

var data = {
  answers: [
    {
      name: name
    }
  ]
};

var url = "https://script.google.com/macros/s/1B3owbnq0_q2gcIfce66dnkAPEwUo9juKeGDNeHuI-mE/exec";

$.ajax({
  url: url,
  type: "POST",
  contentType: "application/json",
  data: JSON.stringify(data),
  success: function(response) {
    console.log("Name successfully sent:", response);
  },
  error: function(xhr, status, error) {
    console.error("Error sending name:", error);
  }
});
}

window.Script2 = function()
{
  const restart1 = object('6cMC1vufi8x');
var answers = [
  { slide: "Slide17", field: "A1", answer: player.GetVar("Slide17_A1") }
];

fetch("https://script.google.com/macros/s/AKfycbyeVXrwdLfco9xLMWaO9v62W0S6sviFsq__fBQR2f4gbLPF5lpw6CxaoAkDSj1oDW01/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});
}

window.Script3 = function()
{
  const restart1 = object('5g9gLz1SFyV');
var answers = [
  { slide: "Slide13", field: "A1", answer: player.GetVar("Slide13_A1") },
  { slide: "Slide13", field: "A2", answer: player.GetVar("Slide13_A2") },
  { slide: "Slide13", field: "A3", answer: player.GetVar("Slide13_A3") }
];

fetch("https://script.google.com/macros/s/AKfycbyeVXrwdLfco9xLMWaO9v62W0S6sviFsq__fBQR2f4gbLPF5lpw6CxaoAkDSj1oDW01/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});
}

window.Script4 = function()
{
  const restart1 = object('5zARIXDha6l');
var answers = [
  { slide: "Slide14", field: "A1", answer: player.GetVar("Slide14_A1") },
  { slide: "Slide14", field: "A2", answer: player.GetVar("Slide14_A2") },
  { slide: "Slide14", field: "A3", answer: player.GetVar("Slide14_A3") }
];

fetch("https://script.google.com/macros/s/AKfycbyeVXrwdLfco9xLMWaO9v62W0S6sviFsq__fBQR2f4gbLPF5lpw6CxaoAkDSj1oDW01/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});
}

window.Script5 = function()
{
  const restart1 = object('5nXg8JDi0bs');
var answers = [
  { slide: "Slide4", field: "A1", answer: player.GetVar("Slide4_A1") },
  { slide: "Slide4", field: "A2", answer: player.GetVar("Slide4_A2") }
];

fetch("https://script.google.com/macros/s/AKfycbyeVXrwdLfco9xLMWaO9v62W0S6sviFsq__fBQR2f4gbLPF5lpw6CxaoAkDSj1oDW01/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});
}

};
