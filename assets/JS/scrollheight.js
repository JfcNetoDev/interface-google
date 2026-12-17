const inputTextarea = document.querySelector("#textareaSearchInput")

inputTextarea.addEventListener("input", ()=>{
    inputTextarea.style.height ="auto"
    inputTextarea.style.height = inputTextarea.scrollHeight + "px"
})