<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lugares Turisticos </title>

    <style>
body {
    background-color: #f0ebac; 
    font-family: Arial, sans-serif;
    padding: 20px;
} 

.Intro h1 {
    color: rgb(0, 120, 255);
    text-align: center; 
    font-size: 50px;
    text-shadow: 2px 2px 5px rgba(0,0,0,0.5);  
}

.Intro p {
    margin: 20px auto;          
    text-align: center;     
    font-size: 18px;
    line-height: 1.6;
    color: #000000;
    padding: 20px;
    border: 2px solid #000000; 
    border-radius: 8px; 
    max-width: 80%; 
}

/* --- Contenedor de las tarjetas --- */
.Lugares {
    display: flex;
    flex-wrap: wrap; 
    justify-content: center; 
    gap: 30px; 
    margin-top: 40px;
}




.card {
    width: 300px;
    height: 380px; 
    background: none; 
    border: none;
    perspective: 1000px; 
}

/* El contenedor interno que va a girar */
.card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.8s;
    transform-style: preserve-3d;
}


.card:hover .card-inner {
    transform: rotateY(180deg);
}


.card-front, .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden; 
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
    overflow: hidden; 
}


.card-front {
    background-color: #ecdfb0ff; 
    color: #333; 
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
}

.card-front h3 {
    color: #c70000;
    font-size: 20px;
    margin-bottom: 15px;
}

.card-front h4 {
    font-size: 15px;
    line-height: 1.5;
    font-weight: normal; 
}


.card-back {
    position: relative;
    background-color: #000;
    transform: rotateY(180deg);
}

.card-back img {
    width: 100%;
    height: 100%;
    object-fit: cover; 
}
.card-back h1 {
    position: absolute;
    color:#c70000 ;
    top: 10%;
    left: 30%;
    border: #000;
    /* background-color:   #333; */
     z-index: 2;

}
.Columnas
{
display: flex;
gap: 30px;
margin-top: 30px;
}
.entradas {
    /* width: 12%; */
    flex: 0 0 50px;    
    background-color: #ecdfb0ff; 
    border: 3px solid #000000ff;
    border-radius: 8px;
    padding: 20px;
      
}
.contenido
{
    flex: 3; 
    background-color: #ecdfb0ff; 
    border: 3px solid #8b8b8bff;
    border-radius: 8px;
    padding: 30px;

}

    </style>
</head>
<body>

    <div class="Intro"> 
        <h1> Colombia </h1> 
        <br>
            <p >Colombia es un destino turístico vibrante, ideal para quienes buscan aventura, cultura y una conexión profunda con la naturaleza. Gracias a su diversidad geográfica, es posible disfrutar de una amplia gama de actividades al aire libre, desde caminatas y avistamiento de aves, hasta deportes extremos como rafting o buceo. El país te permite explorar ecosistemas únicos que van desde selvas tropicales hasta imponentes páramos andinos, cada uno con su propia riqueza biológica. Para que empieces a planear tu viaje, algunos lugares que te podemos recomendar son:
 </p>
    </div>        

    <div class=Lugares> 

        <div class="card">
            <div class="card-inner">
                <div class="card-front">
                    <h3> Cartagena de Indias</h3>
                    <br>
                    <h4>Una joya colonial en la costa Caribe, Cartagena deslumbra con su Ciudad Amurallada, calles empedradas, balcones floridos y el imponente Castillo de San Felipe de Barajas. Es Patrimonio de la Humanidad por la UNESCO y ofrece una mezcla perfecta de historia, cultura y playa</h4>
                 </div>
                
                <div class="card-back">
                    <img src="https://cdn.colombia.com/images/v2/turismo/sitios-turisticos/cartagena/ciudad-cartagena-800.webp" alt="Cartagena">
                </div>
            </div>
        </div>
        <div class="card">
            <div class="card-inner">
                <div class="card-front">            
                    <h3> Desierto de la Tatacoa </h3>
                    <br>
                    <h4>Este paisaje árido en el Huila parece sacado de otro planeta. Sus formaciones rocosas rojizas y grises crean un escenario ideal para la fotografía y la observación de estrellas. Es uno de los mejores lugares del país para el turismo astronómico </h4>
                 </div>
                
                <div class="card-back">
                    <img src="https://www.otbcali.com/wp-content/uploads/2019/10/huila3.png" alt="Cartagena">
                </div>
            </div>            
        </div>
        <div class="card">
            <div class="card-inner">
                <div class="card-front">               
                    <h3> Caño Cristales</h3>
                    <br>
                    <h4>Conocido como el “río de los cinco colores”, Caño Cristales en el Meta es un espectáculo natural gracias a la planta acuática Macarenia clavigera. Sus aguas se tiñen de rojo, amarillo, verde, azul y negro entre junio y noviembre</h4>
                 </div>
                
                <div class="card-back">
                    <img src="https://www.canocristales.co/wp-content/uploads/2019/08/Can%CC%83o-Cristales-Colombia-Cascada-de-Carol-Cristal-en-Can%CC%83o-Cristales-foto-Mario-Carvajal-3.jpg" alt="Cartagena">
                </div>
            </div>    
        </div>
        <div class="card">
            <div class="card-inner">
                <div class="card-front">                 
                    <h3> Valle del Cocora</h3>
                    <br> 
                    <h4>Ubicado en el Quindío, este valle es famoso por sus altísimas palmas de cera, el árbol nacional de Colombia. Rodeado de montañas verdes, es ideal para senderismo y para conectar con la naturaleza en pleno corazón del Eje Cafetero</h4>
                </div>
                
                <div class="card-back">
                    <img src="https://i0.wp.com/passporterapp.com/es/blog/wp-content/uploads/2021/09/que-ver-en-Valle-del-Cocora-colombia.jpg?w=1080&ssl=1" alt="Cartagena">
                    <h1 href= >Mas Detalles </h1>
                </div>
            </div>    
        </div>
    </div>

<div class="Columnas">
    <div class="entradas">
        <?php
    echo do_shortcode('[entradas-part]')
?>
    </div>

    <div class="contenido">
   <?php  echo do_shortcode('[servicios_list]') ?>
    </div>

</div>

</body>
</html>