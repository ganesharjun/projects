import React from "react";

const MovieEx = (props) =>{
    return(
        <div className="movie">
            <figure>
                <img src={props.path} alt=""></img>
                <figcaption>
                    <h3>{props.title}</h3>
                    <p>{props.cateogory}</p>
                </figcaption>
            </figure>
        </div>
    )
}

export default MovieEx