import './App.css'
function Origen() {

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
            <div className='Padre2'>
                <section class="container my-5 seccion-origen">
                    <h2 class="text-center mb-4">Origen</h2>

                    <div class="card">
                        <img src="https://source.unsplash.com/1200x600/?nativity" class="card-img-top"/>
                        <div class="card-body">
                            La Navidad tiene su origen en las primeras comunidades cristianas que celebraban el nacimiento de Jesús, integrando con el tiempo otras tradiciones culturales.
                        </div>
                    </div>
                </section>

            </div>
            </div>
    </>
  )
}

export default Origen
