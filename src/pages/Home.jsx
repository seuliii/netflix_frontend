import Header from "../components/Header.jsx";
import ContentList from "../components/ContentList.jsx";
import LikeContentList from "../components/LikeContentList.jsx";
const Home = () =>{

    return(
        <div className="Home">
            <Header/>
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
                <div className="text-lg font-bold text-gray-700">
                    StreamFinder
                </div>
            </div>
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
                <p>대충 프로젝트 설명하는 글</p>
            </div>
            <ContentList/>
            <LikeContentList />
        </div>
    );
}

export default Home;