import CanvasItem from "./CanvasItem";

function CanvasList({filteredData, flag, onDelete}) {
  if( filteredData.length == 0 ) {
    return (
          <div className="text-center py-10">
            <p className="text-xl text-gray-600">목록이 없습니다</p>
          </div>
    )} 
    else {
       return (
        <div className={`grid grid-cols-1 ${flag ? ' sm:grid-cols-2 lg:grid-cols-3' : ''} gap-6`}>
          {filteredData.map(item => 
            <CanvasItem key={item.id} {...item} 
            onDelete={(e)=> 
                        {
                          e.preventDefault();
                          onDelete(item.id);
                        }
            }/>
          )}
          
        </div>
      )
    }
  }
export default CanvasList;