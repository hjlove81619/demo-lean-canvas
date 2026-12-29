function CatagoryFilter({catagory, onChange}) {
  const catagorys = ['신규','헬스케어','물류','여행'];

  return (
    <div>
      <select className="border p-2 rounded-lg w-full sm:w-32" 
              value={catagory} 
              onChange={(e)=>onChange(e.target.value)}>
        <option value=''>전체</option>
        {catagorys.map(cata => 
          <option key={cata} value={cata}>{cata}</option>)
        }
      </select>
    </div>
  );
}

export default CatagoryFilter;