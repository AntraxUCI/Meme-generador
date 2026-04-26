document.addEventListener("DOMContentLoaded", function() {
    const form  = document.getElementById("form");
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const imgUrl = document.getElementById("img-url").value;
        const textTop = document.getElementById("text-top").value;
        const textBottom = document.getElementById("text-bottom").value;
        const img = document.createElement("img");
        img.crossOrigin = "anonymous";
        img.src= imgUrl;
        
        const container = document.getElementById("meme-container");
        
        const meme = document.createElement("div");
        meme.classList.add("meme");
        meme.appendChild(img);
        container.appendChild(meme);
        
        const topText = document.createElement("div");
        topText.classList.add("top-text");
        topText.innerText= textTop;
        meme.appendChild(topText);
        
        const bottomText = document.createElement("div");
        bottomText.classList.add("bottom-text");
        bottomText.innerText = textBottom;
        meme.appendChild(bottomText);
      
        document.getElementById("img-url").value = "";
        document.getElementById("text-top").value = "";
        document.getElementById("text-bottom").value= "";

    });
    


});