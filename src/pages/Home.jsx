import { useState } from 'react';
import CanvasList from '../components/CanvasList';
import SearchBar from '../components/SearchBar';
import ViewToggle from '../components/ViewToggle';
import { getCanvases, createCanvases, deleteCanvas } from '../api/canvas';
import Loading from '../components/Loading';
import Error from '../components/Error';
import Button from '../components/Button';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CatagoryFilter from '../components/CatagoryFilter';


function Home() {
  
  //const [searchText, setSearchText] = useState();
  const [filter, setFilter] = useState({
    searchText : undefined,
    catagory : undefined
  });

  const handleFilter = (key, value) => {
    //console.log('key : ' , key, ' , value : ' , value)
    setFilter({
      ...filter,
      [key] : value
    })
  }
  const [flag, setFlag] = useState(true);

  const queryClient = useQueryClient();

  const {data = [], isLoading, error, refetch} =  useQuery({
    queryKey : ['canvases', filter.searchText, filter.catagory],
    queryFn : () => {
      console.log("fetching data")
      return getCanvases({ title_like: filter.searchText, type_like: filter.catagory });
    
    },
    staleTime : 1000 // 5분동안 데이터가 신선한(Fresh) 상태를 유지
  });

  const { mutate : createNewCanvas, isLoading:isLoadingCreate } = useMutation({
    mutationFn : createCanvases,
    onSuccess : () => queryClient.invalidateQueries(['canvases']),
    onError : err => alert(err.message)
  });

   const { mutate : delCanvas } = useMutation({
    mutationFn : deleteCanvas,
    onSuccess : () => queryClient.invalidateQueries(['canvases']),
    onError : err => alert(err.message)
  });

  const handleDelete = async (delId) => {
    //console.log('delId : ' , delId)
    if( confirm("삭제하시겠습니까?") === false) {
      return;
    }

    delCanvas(delId);
  }

  const handleCreateCanvas = async () =>  {
     createNewCanvas();
  }

    return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between">
        <div className='flex gap-2 flex-col w-full sm:flex-row mb-4 sm:mb-0'>
          <SearchBar setSearchText={(val)=>handleFilter('searchText', val)}/>
          <CatagoryFilter catagory={filter.catagory} onChange={(val)=>handleFilter('catagory', val)}/>
        </div>
        <ViewToggle flag={flag} setFlag={setFlag}/>
        
      </div>
      <div>
        <Button className="flex justify-end mb-6" onClick={handleCreateCanvas} loading={isLoadingCreate}>등록하기</Button>
      </div>
      <CanvasList filteredData={data}
                 flag={flag} onDelete={handleDelete}
                 />
      {isLoading && <Loading />}
      {error && <Error message={error.message} onRetry={()=>{refetch({"title:contains" : filter.searchText })}}/>}
      {!isLoading && data.length == 0 
      && ( <div className="text-center py-10">
            <p className="text-xl text-gray-600">검색 결과가 없습니다</p>
          </div>)
      }
     
      
    </div>
  );
}

export default Home;
