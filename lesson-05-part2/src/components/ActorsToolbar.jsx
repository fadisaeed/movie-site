import "./SearchBar.css";
import { actors } from "../data/actors.js";
import { useState } from "react";

function ActorsToolbar({actorname,actornamechange,country,countryChange,sortChoosed,sortChange}) {
   const arr=actors.map(actor=>actor.country).filter((country,index,actors)=>actors.indexOf(country)===index);
    return (
    <div className="search-bar">
      <label className="search-bar__field search-bar__field--grow">
        <span className="search-bar__label">חיפוש</span>
        <input className={actorname?"search-bar__input search-bar__input--active":"search-bar__input"} type="text" placeholder="שם השחקן..." 
        value={actorname}
        onChange={e=>actornamechange(e.target.value)}
        />
      </label>
      <label className="search-bar__field">
        <span className="search-bar__label">מדינה</span>
        <select className="search-bar__input"
        value={country}
        onChange={e=>countryChange(e.target.value)}>
          <option value="all">כל המדינות</option>
          {arr.map(actor=><option key={actor}>{actor}</option>)}
        </select>
      </label>

      <label className="search-bar__field">
        <span className="search-bar__label">מיון</span>
        <select className="search-bar__input"
        value={sortChoosed}
        onChange={e=>sortChange(e.target.value)}>
          <option value="name">לפי שם</option>
          <option value="age">לפי גיל</option>
          <option value="popularity">לפי פופולריות</option>
          <option value="movies">לפי מספר סרטים</option>
        </select>
      </label>
    </div>
  );
}

export default ActorsToolbar;
