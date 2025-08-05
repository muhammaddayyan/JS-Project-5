var arr = [
	{
		dp: "https://plus.unsplash.com/premium_photo-1754059388488-06e2de24ec72?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		story:
			"https://images.unsplash.com/photo-1753190514766-633829088a07?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
	},
	{
		dp: "https://images.unsplash.com/photo-1743487700449-653b475f86f4?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		story:
			"https://plus.unsplash.com/premium_photo-1673254850290-88ff437e170a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
	},
	{
		dp: "https://images.unsplash.com/photo-1752351354288-ae30e069c15a?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		story:
			"https://plus.unsplash.com/premium_photo-1752865090514-7be20ae23a3e?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
	},
	{
		dp: "https://plus.unsplash.com/premium_photo-1730990242635-e02b72dcec80?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		story:
			"https://images.unsplash.com/photo-1527049979667-990f1d0d8e7f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
	},
]

var storiyan = document.querySelector("#storiyan");
var clutter = "";

arr.forEach(function (elem, idx) {
	clutter += `<div class="story">
    <img id="${idx}" src="${elem.dp}" alt="">
    </div>`
});

storiyan.innerHTML = clutter;

  storiyan.addEventListener("click", function (dets) {
	document.querySelector("#full-screen").style.display = "block";
	document.querySelector("#full-screen").style.backgroundImage = `url(${arr[dets.target.id].story})`;
  
  setTimeout(function(){
  document.querySelector("#full-screen").style.display = "none"
  },3000)
});
