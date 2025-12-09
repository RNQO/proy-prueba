function Cursos() {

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
                    <a class="nav-link" href="Cursos">tradiciones</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="Origen">Origen</a>
                </li>
               
                </ul>
              <div className="Padre2">
                  <section class="container my-5 seccion-tradiciones">
                    <h2 class="text-center mb-4">Tradiciones</h2>

                    <div class="row row-cols-1 row-cols-md-3 g-3">
                        <div class="col">
                            <div class="card h-100">
                                <img src="https://source.unsplash.com/400x300/?christmas-lights" class="card-img-top"/>
                                <div class="card-body">
                                    Luces navideñas que adornan casas y calles.
                                </div>
                            </div>
                        </div>

                        <div class="col">
                            <div class="card h-100">
                                <img src="https://source.unsplash.com/400x300/?christmas-gifts" class="card-img-top"/>
                                <div class="card-body">
                                    Intercambio de regalos entre familiares y amigos.
                                </div>
                            </div>
                        </div>

                        <div class="col">
                            <div class="card h-100">
                                <img src="https://source.unsplash.com/400x300/?family-christmas" class="card-img-top"/>
                                <div class="card-body">
                                    Reuniones familiares para compartir la cena navideña.
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

              </div>
            </div>
            </div>
    </>
  )
}

export default Cursos
