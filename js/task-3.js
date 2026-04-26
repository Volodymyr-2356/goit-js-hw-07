const textInput = document.querySelector('#name-input');
console.log(textInput)

const outputText = document.querySelector('#name-output');
console.log(outputText);

textInput.addEventListener("input", event => {
    const value = event.currentTarget.value.trim();
    if (value === "") {
        outputText.textContent = "Anonymous";
    }
    else {
        outputText.textContent = value;
    }
    
    
})
