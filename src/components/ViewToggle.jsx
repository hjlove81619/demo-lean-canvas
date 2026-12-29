import { FaList, FaTh } from "react-icons/fa";

function ViewToggle({flag, setFlag}) {
  return (
    <div className="flex space-x-2">
      <button
        className={`p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${flag ? 'bg-blue-500 text-white':'bg-gray-200'} `}
        aria-label="Grid view"
        onClick={()=> setFlag(true)}
      >
        <FaTh />
      </button>
      <button
        className={`p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${!flag ? 'bg-blue-500 text-white':'bg-gray-200'}  `}
        aria-label="List view"
        onClick={()=> setFlag(false)}
      >
        <FaList />
      </button>
    </div>
  )
}
export default ViewToggle;
