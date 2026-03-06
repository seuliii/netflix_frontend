import {useEffect, useState} from "react";
import {getContentList} from "@/api/content.jsx";

const ContentList = () => {
    const [contentList, setContentList] = useState([]);
    useEffect(() => {
        getContentList()
            .then(res => setContentList(res.data)
            .catch(err => console.log(err))
            );
    },[]);
    console.log(contentList);
    return(
        <div className="ContentList">
            <div className="grid grid-cols-3 gap-3 max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
                <div>01</div>
                <div>02</div>
                <div>03</div>
                <div>04</div>
                <div>05</div>
                <div>06</div>
            </div>
        </div>
    )
}

export default ContentList;