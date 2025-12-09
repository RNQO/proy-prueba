import Card from "./Card"

function Principal() {

  return (
    <>
        <div className="padre">
            <div className='Titulo'>
                <h1>
                Navidad
                </h1>
            </div>
            <div className='barra'>
                <ul class="nav nav-tabs">
                <li class="nav-item">
                    <a class="nav-link " aria-current="page" href="/">Principal</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="Cursos">Tradiciones</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="Origen">Origen</a>
                </li>
               
                </ul>
            </div>
            <div className="Padre2">
                <section class="container my-5 seccion-navidad">
                    <h2 class="text-center mb-4">¿Qué es la Navidad?</h2>

                    <div id="queEsCarousel" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-inner">
                            <div class="carousel-item active">
                                <img src="/public/familia.png" class="d-block w-100"/>
                            </div>
                            <div class="carousel-item">
                                <img src="https://source.unsplash.com/1200x600/?christmas-tree" class="d-block w-100"/>
                            </div>
                        </div>
                    </div>

                    <div class="card mt-3">
                        <div class="card-body">
                            La Navidad celebra el nacimiento de Jesús el 25 de diciembre y es una época de unión, paz y convivencia familiar.
                        </div>
                    </div>
                </section>

            </div>
            

        </div>
    </>
  )
}

export default Principal
