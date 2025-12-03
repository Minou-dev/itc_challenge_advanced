import "./searchbar.css"
import { CiSearch } from "react-icons/ci";

export default function SearchBar() {

    return <div className="search-bar-container">
        <CiSearch className="search-icon"/>
        <input className="search-bar" type="text" placeholder="     Search member..." />
    </div>
}