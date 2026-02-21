function analyzeText() {
    let text = document.getElementById("textInput").value;
    if (text.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    let length = text.length;
    let upper = text.toUpperCase();
    let lower = text.toLowerCase();
    let trimmed = text.trim();
    let sliceExample = text.slice(0, 5);
    let includesExample = text.includes("a");
    let replaceExample = text.replace("old", "new");
    let indexOfExample = text.indexOf("e");

    let output = `
Original Text: "${text}"
Length: ${length}
Uppercase: ${upper}
Lowercase: ${lower}
Trimmed: "${trimmed}"
Slice (0-5): "${sliceExample}"
Includes 'a'? ${includesExample}
Replace 'old' with 'new': "${replaceExample}"
Index of 'e': ${indexOfExample}
`;

    alert(output);
}