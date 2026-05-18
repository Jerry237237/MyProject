import ArticleCard from "./components/ArticleCard";
function App() {
  return ( 
    <div>
      <ArticleCard titre="Article 1" auteur="JERRY DON" contenu="Un portrait detaillé du personnage."/>
      <ArticleCard titre="Article 2" auteur="Mr MACHEKENG" contenu="Decouvrez de vous même."/>
      <ArticleCard titre="Article 3" auteur="Mr MANDELSONE" contenu="Le retour de la bête."/>
    </div>
  );
}

export default App;