const hiddenFooter = document.getElementById("hidden-footer")
const hiddenHeader = document.getElementById("hidden-header")
const hiddenBody = document.getElementById("hidden-body")
const flexFooter = document.getElementById("flex-footer")
const flexBody = document.getElementById("flex-body")
const flexHeader = document.getElementById("flex-header")
const draw = document.getElementById("draw")
const flexElement = document.getElementById("flex-element")

draw.addEventListener("click", () =>{
    hiddenFooter.style.display = "flex"
    hiddenBody.style.display = "flex"
    hiddenHeader.style.display = "flex"
    flexElement.style.display = "none"
    flexFooter.style.display = "none"
    flexBody.style.display = "none"
    flexHeader.style.display = "none"
});
hiddenHeader.addEventListener("click", () =>{
    hiddenFooter.style.display = "none"
    hiddenBody.style.display = "none"
    hiddenHeader.style.display = "none"
    flexElement.style.display = "flex"
    flexFooter.style.display = "flex"
    flexBody.style.display = "inline-block"
    flexHeader.style.display = "flex"
})