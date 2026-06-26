import React from "react";
import MovieEx from "./MovieEx";

const Movies = () =>{
    const movies = [
  {
    title: "Akhanda 2: Thaandavam",
    category: "Action/Drama",
    path: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS8xMCAgMTYuOUsrIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00416621-ummlfjuvmg-portrait.jpg"
  },
  {
    title: "Sholay: The Final Cut",
    category: "Action/Adventure/Comedy/Drama",
    path: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTIuN0srIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end:l-text,ie-UFJPTU9URUQ%3D,co-FFFFFF,bg-DC354B,ff-Roboto,fs-20,lx-N16,ly-12,lfo-top_right,pa-12_14_12_14,r-6,l-end/et00474902-jkycbfypnp-portrait.jpg"
  },
  {
    title: "Dhurandhar",
    category: "Action/Thriller",
    path: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4yLzEwICAxMTRLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00452447-sqlwvhcvaf-portrait.jpg"
  },
  {
    title: "Avatar: Fire And Ash",
    category: "Action/Adventure/Fantasy/Sci-Fi",
    path: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MS4zTSsgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00407893-vxwcyqthbn-portrait.jpg"
  }
];

    return(
        <div className="movies">
            <h1>Latest Movies</h1>
            {
                movies.map((movie, index) =>{
                    return <MovieEx key={index} title={movie.title} category={movie.category} path={movie.path}/>
                })
            }
        </div>
    )
}
export default Movies