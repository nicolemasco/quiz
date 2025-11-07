var panorama, viewer, container, infospot;

container = document.querySelector('#container_principal');

panorama = new PANOLENS.ImagePanorama('imagenes/quiz.jpg');

// Primer infospot
var infospot1 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot1.position.set(500, -323, -124);

// Texto que aparecerá en el SweetAlert
var textoIsla = `
    La isla central combina funcionalidad y estilo, ofreciendo espacio para cocinar y compartir.<br>
    Está hecha con mármol negro y base de madera oscura.
`;


infospot1.addEventListener("click", function () {
    Swal.fire({
        title: "Isla de Cocina",
        html: `
            <iframe width="300" height="200" frameborder="0"
                src="https://lottie.host/embed/f0f2ad66-9aad-456d-86d7-4ad854b28a90/cBevWscPdZ.json">
            </iframe>
            <br><br>
            <p style="font-size:15px; color:#333;">${textoIsla}</p>
        `,
        showConfirmButton: true,
        confirmButtonText: "Cerrar",
        width: 420,
        background: "#fff",
    });
});

panorama.add(infospot1);

//egundo infospot 
var infospot2 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot2.position.set(-67, -258, -500);
infospot2.addHoverText('Las alfombras neutras ayudan a delimitar zonas dentro de espacios integrados. El gris es versátil y combina con tonos cálidos y fríos', -60);
infospot2.element.innerHTML = '<div style="background-color: rgba(0, 0, 0, 0.8); color:#fff; border-radius: 5px; padding: 10px; font-size: 14px; width: 200px;">Las alfombras neutras ayudan a delimitar zonas dentro de espacios integrados. El gris es versátil y combina con tonos cálidos y fríos</div>';
panorama.add(infospot2);

//tercer infospot 
var infospot3 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot3.position.set(-500, -198, -185);
infospot3.addHoverText('', -60);
infospot3.element.innerHTML = `
    <div class="" style="">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/mEhzAWw0Sec?si=DS10UHlu42HPpbB1"></iframe>        
    </div>
`;

panorama.add(infospot3);



// cuarto infospot 
var infospot4 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot4.position.set(-500, -458, -222);

var textoHorno = "El horno se ubica justo debajo de la estufa, siguiendo una disposición tradicional y funcional. Este diseño facilita el acceso durante la cocción y mantiene la armonía visual en la zona de preparación.";

infospot4.addHoverText("Horno tradicional", -60);

infospot4.element.innerHTML = `
  <div style="background-color: rgba(0, 0, 0, 0.9); color:#fff; border-radius: 5px; padding: 10px; font-size: 14px; width: 220px; text-align: center;">
      <img src="imagenes/horno.png" 
           alt="Horno tradicional" 
           style="width: 100%; border-radius: 5px; margin-bottom: 8px;">
      ${textoHorno}
  </div>
`;

panorama.add(infospot4);

//QUINTO infospot 
var infospot5 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot5.position.set(-500, 146, -165);
infospot5.addHoverText('', -60);

infospot5.element.innerHTML = `
    <div class="" style="">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/7oBwFnY_jgk?si=i-m-kYedDGFvyzGF"></iframe>        
    </div>
`;

panorama.add(infospot5);


//sexto infospot 
var infospot6 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot6.position.set(500, -90, 164);
infospot6.addHoverText('', -60);
infospot6.element.innerHTML = '<div style="color:#000; border-radius: 5px; padding: 10px; font-size: 14px; width: 200px;"><audio controls><source src="audio/lavadero.mp3" type="audio/mpeg"></audio></div>';
panorama.add(infospot6);


//septimo infospot 
var infospot7 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot7.position.set(-376, -143, -500);
infospot7.addHoverText('',100);
infospot7.element.innerHTML = `
    <div style="background-color: rgba(0, 0, 0, 0.8); color:#fff; border-radius: 5px; padding: 10px; font-size: 14px; width: 200px;">
        Catálogo de estilos de sofás en diseño interior en PDF.
    </div>
`;
infospot7.addEventListener('click', function() {
    window.open("pdf/sofas.pdf", "_blank");
});
panorama.add(infospot7);


// octavo infospot 
var infospot8 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot8.position.set(-292, -2, -500);
infospot8.addHoverText('El marco de madera color beige-anaranjado aporta calidez al ambiente y complementa los tonos claros del mobiliario. La ventana amplía visualmente el espacio', -60);
infospot8.element.innerHTML = '<div style="background-color: rgba(0, 0, 0, 0.8); color:#fff; border-radius: 5px; padding: 10px; font-size: 14px; width: 200px;">El marco de madera color beige-anaranjado aporta calidez al ambiente y complementa los tonos claros del mobiliario. La ventana amplía visualmente el espacio</div>';
panorama.add(infospot8);

// noveno infospot 
var infospot9 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot9.position.set(500, 89, -145);
infospot9.addHoverText('Aprovechar la altura de las gavetas superiores permite mantener una cocina ordenada sin sobrecargar el diseño', -60);
infospot9.element.innerHTML = '<div style="background-color: rgba(0, 0, 0, 0.8); color:#fff; border-radius: 5px; padding: 10px; font-size: 14px; width: 200px;">Aprovechar la altura de las gavetas superiores permite mantener una cocina ordenada sin sobrecargar el diseño</div>';
panorama.add(infospot9);

//decimo infospot 
var infospot10 = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
infospot10.position.set(81, -387, -500);
infospot10.addHoverText('El piso beige claro refleja la luz natural, aportando amplitud y luminosidad. Es ideal para equilibrar muebles de tonos más oscuros', -60);
infospot10.element.innerHTML = '<div style="background-color: rgba(0, 0, 0, 0.8); color:#fff; border-radius: 5px; padding: 10px; font-size: 14px; width: 200px;">El piso beige claro refleja la luz natural, aportando amplitud y luminosidad. Es ideal para equilibrar muebles de tonos más oscuros</div>';
panorama.add(infospot10);

// Agrega la panorámica al visor
viewer = new PANOLENS.Viewer({ container: container });
viewer.add(panorama);