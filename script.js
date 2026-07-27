function upDate(previewPic) {
    /* In this function you should  
       1) change the url for the background image of the div with the id = "image"  
        to the source file of the preview image  
       2) Change the text of the div with the id = "image"  
        to the alt text of the preview image  
    */
    
    // Paso 1: Seleccionar el div con id "image"
    var divImage = document.querySelector('#image');
    // También podrías usar: var divImage = document.getElementById('image');
    
    // Paso 2: Cambiar la imagen de fondo
    // Usamos previewPic.src que contiene la URL de la imagen
    divImage.style.backgroundImage = "url('" + previewPic.src + "')";
    
    // Paso 3: Cambiar el texto del div
    // Usamos previewPic.alt que contiene el texto alternativo
    divImage.innerHTML = previewPic.alt;
    
    // Opcional: Para depuración, puedes descomentar estas líneas
    // console.log("URL de la imagen: " + previewPic.src);
    // console.log("Texto alternativo: " + previewPic.alt);
}

function unDo() {
    /* In this function you should  
       1) Update the url for the background image of the div with the id = "image"  
        back to the original image. You can use the css code to see what that original URL was  
       2) Change the text of the div with the id = "image"  
        back to the original text. You can use the html code to see what that original text was  
    */
    
    // Paso 1: Seleccionar el div con id "image"
    var divImage = document.querySelector('#image');
    // También podrías usar: var divImage = document.getElementById('image');
    
    // Paso 2: Restaurar la imagen de fondo a su estado original (vacío)
    divImage.style.backgroundImage = "url('')";
    
    // Paso 3: Restaurar el texto original
    divImage.innerHTML = "Hover over an image below to display here.";
    
}