import { useState } from "react";

function ArticleCard({titre, auteur, contenu}){
    const[likes, setLikes] = useState(0);

    return (
        <div style={{border: "1px solid #ccc", margin: "16px", padding: "16px", borderRadius: "8px"}}>
            <h2>{titre}</h2>
            <p>{auteur}</p>
            <p>{contenu}</p>
            <button onClick={() => setLikes(likes + 1)}>Like👍 ({likes})</button>
        </div>
    );
}

export default ArticleCard;