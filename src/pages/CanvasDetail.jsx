import { useParams } from "react-router-dom";
import CanvasTitle from "../components/CanvasTitle";
import LeanCanvas from "../components/LeanCanvas";
import { useEffect, useState } from "react";
import { getCanvasById, updateCanvasd, updateTitleId } from "../api/canvas";

function CanvasDetail() {
    const {id} = useParams();
    const [canvas, setCanvas] = useState();
    
    const fetchCanvas = async() => {
        console.log('fetchCanvas id : ' , id)
        const data = await getCanvasById(id);
        setCanvas(data);
    };

    useEffect(()=>{        
        fetchCanvas();
    }, [])

    const handleTitleChange = async(title) => {
        try {
            await updateTitleId(id, title)
        } catch(err) {
            alert(err.message)
        }
    }

    const handleCanvasChange = async (updatedCanvas) => {
        try {
            await updateCanvasd(id, updatedCanvas);
            fetchCanvas();
        }catch (err) {
             alert(err.message)
        }
    }
    return (        
        <>
        <CanvasTitle value={canvas?.title} onChange={handleTitleChange}/>  
        {canvas &&<LeanCanvas canvas={canvas} onCanvasChange={handleCanvasChange} />} 
        </>
    );
}

export default CanvasDetail;