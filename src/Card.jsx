import './App.css'
function Card(props) {

    return (
        <>
            <div className="card" >
                <img src={props.ruta} className="card-img-top" alt="..."/>
                <div className="card-body">
                    <p className="card-text">{props.contenido}</p>
                </div>
            </div>
            
        </>
    )
}
export default Card