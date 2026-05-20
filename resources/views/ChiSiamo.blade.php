<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Aurora Tours</title>
    <!-- GOOGLE FONT -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Cantata+One&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Lexend:wght@100..900&family=Miranda+Sans:ital,wght@0,400..700;1,400..700&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Orbitron:wght@400..900&family=Zen+Dots&display=swap"
        rel="stylesheet">
    {{-- Swiper --}}
    <link rel="stylesheet"href="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css" />
    <!-- CSS BOOTSTRAP -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <!-- CSS CUSTOM -->
    <link rel="stylesheet" href="/style.css">
</head>

<body>
    {{-- HEADER --}}
    <!-- Slider main container -->
    <div class="swiper hero-swiper position-relative">

        <div class="position-absolute top-50 start-50 translate-middle text-center z-3">
            <h1 class="text-wh display-1 fw-bold">
                Aurora Tours
            </h1>
            <p class="text-wh fs-4">
                Scopri il mondo con noi
            </p>
        </div>
        <!-- Additional required wrapper -->
        <div class="swiper-wrapper">
            <!-- Slides -->
            <div class="swiper-slide"><img
                    src="https://content.skyscnr.com/m/4c96fd9216456af8/original/GettyImages-475025974.jpg?resize=1224%3Aauto"
                    alt="Canyon Antilope" class="img-fluid"></div>
            <div class="swiper-slide"><img
                    src="https://www.anitavillas.it/blog/wp-content/uploads/luoghi-belli-in-italia-torre-di-pisa.jpg"
                    alt="Torre di pisa" class="img-fluid"></div>
            <div class="swiper-slide"><img
                    src="https://direzioneaeroporto.com/wp-content/uploads/2021/05/C42722A2-CC54-429B-AA09-F344FC8130CA-scaled.jpeg"
                    alt="Svizzera" class="img-fluid"></div>
            <div class="swiper-slide"><img
                    src="https://wallpapers.com/images/featured/i-posti-piu-belli-del-mondo-ixted75dnonldfh8.jpg"
                    alt="Lago" class="img-fluid"></div>
            <div class="swiper-slide"><img
                    src="https://siviaggia.it/wp-content/uploads/sites/2/2019/10/terme-saturnia.jpg" alt="Roma"
                    class="img-fluid"></div>
            <div class="swiper-slide"><img
                    src="https://www.thejambo.it/wp-content/uploads/2023/03/Le-5-migliori-destinazioni-per-chi-ama-i-fiori-pexels-ray-bilcliff-.jpg"
                    alt="fiori" class="img-fluid"></div>

        </div>
        <!-- If we need pagination -->
        <div class="swiper-pagination"></div>


    </div>

    {{-- HEADER END --}}

    {{-- NAVBAR --}}
    <nav class="navbar navbar-expand-lg sticky-top ">
        <div class="container-fluid">
            <a class="navbar-brand" href="#"><img src="./media/bussolagrigio.png" alt="rosa dei venti"
                    class="img-fluid logo"></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
                aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse justify-content-center" id="navbarNavAltMarkup">
                <div class="navbar-nav">
                    <a class="nav-link" aria-current="page" href="/">Home</a>
                    <a class="nav-link mx-5" href="/Annunci">Annunci</a>
                    <a class="nav-link" href="/ChiSiamo">Chi siamo</a>

                </div>
            </div>
            <a class="navbar-brand opacity-0" href="#">Navbar</a>

        </div>
    </nav>

    {{-- NAVBAR END --}}

    {{-- Section numbers --}}
    <section class="container-fluid">
        <div class="row justify-content-center align-items-center row-custom  bg-pe">
            <div class="col-12 col-md-3  ">
                <p class="text-center mb-0 text-gr fw-bold">Oltre 200 possibili destinazioni.</p>
            </div>
            <div class="col-12 col-md-3 ">
                <p class="text-center mb-0 text-gr fw-bold">600 sedi fisiche in tutto il mondo.</p>
            </div>
            <div class="col-12 col-md-3  ">
                <p class="text-center mb-0 text-gr fw-bold">pagamento a rate e con carta.</p>
            </div>
    </section>

    {{-- Section numbers end --}}

    {{-- AboutUs --}}
    <section class="conatiner">
        <div class="row">
            <div class="col-12">
                <h2 class="h1 display-1 text-center">Piacere di conoscerti <br class="text-center">e <br
                        class="text-center">benvenuto in Aurora Tours</h2>
            </div>
            <div class="col-12">
                <h3 class=" text-center fw-bold my-5">Conoscici</h3>
            </div>
            <div class="col-12 d-flex justify-content-center">
                <div id="wrapper1" class="line position-relative my-5">
                    <i class="fa-solid fa-plane fa-3x position-absolute"></i>
                </div>
            </div>
            <div id="wrapperUs" class="col-12 d-flex justify-content-center ">
                {{-- <div class="card card-us" style="width: 18rem;">
                    <img src="..." class="card-img-top" alt="...">
                    <div class="card-body">
                        <h4 class="card-title">Card title</h4>
                        <p class="card-text">Some quick example text to build on the card title and make up the bulk of
                            the card’s content.</p>
                        
                    </div>
                </div> --}}

            </div>
        </div>
    </section>


    {{-- AboutUS --}}


    {{-- Footer --}}
    <footer class="container-fluid">
        <div class="row bg-pe">
            <div class="col-12">
                <ul class="d-flex ul-footer justify-content-around align-items-center mb-0">
                    <li class="fw-bold ">Email:Auroratour@vivibene.it</li>
                    <li class="fw-bold ">P.IVA:123456789</li>
                    <li>
                        <a href="https://www.facebook.com/?locale=it_IT"><i
                                class=" icon fa-lg fa-brands fa-facebook-f"></i></a>
                        <a href="https://x.com/?lang=it"><i class="icon fa-lg fa-brands fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/"><i class=" icon fa-lg fa-brands fa-instagram"></i></a>
                        <a href="https://www.tiktok.com/it-IT/"><i
                                class=" icon fa-lg fa-brands fa-tiktok"></i></i></a>
                    </li>

                </ul>
            </div>
        </div>
    </footer>
    {{-- Footer END --}}


    {{-- <div style="height: 4000px"></div> --}}













    {{-- Fontawesome --}}
    <script src="https://kit.fontawesome.com/7c80ed7f5d.js" crossorigin="anonymous"></script>
    {{-- Swiper --}}
    <script src="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js"></script>

    <!-- JS BOOTSTRAP -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous">
    </script>
    <!-- JS CUSTOM -->
    <script src="/chisiamo.js"></script>
</body>

</html>
