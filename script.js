// making dark mode and light mode
// Add css variables to the root files
// add a dark theme class variable to the css
// get the image icons id
// create an onclick function on the the icon element
// inside the function , call the document's body classList and call the toggle method,
// inside the toggle method , add the 'dark-theme' class 
// check if the document's body's classList contains the 'dark theme' class,
// if so, change the icons image src to the sun icon using the correct img filepath
// else set the img src icon to the moon icon

const icon = document.getElementById("icon");
icon.onclick = function(){
    document.body.classList.toggle("dark-theme");
    if(document.body.classList.contains("dark-theme")){
        icon.src = "images/sun.png";
    }else {
        icon.src = "images/moon.png";
    }
}